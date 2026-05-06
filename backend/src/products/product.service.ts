import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

/**
 * ProductService
 * Handles all business logic related to products
 */
@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  /**
   * Get all products
   */
  async findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  /**
   * Get a product by ID
   * @param id Product ID
   * @throws NotFoundException if product doesn't exist
   */
  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  /**
   * Create a new product
   * @param createProductDto Product data
   */
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return this.productRepository.save(product);
  }

  /**
   * Update a product
   * @param id Product ID
   * @param updateProductDto Updated product data
   * @throws NotFoundException if product doesn't exist
   */
  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findOne(id);
    Object.assign(product, updateProductDto);
    return this.productRepository.save(product);
  }

  /**
   * Delete a product
   * @param id Product ID
   * @throws NotFoundException if product doesn't exist
   */
  async remove(id: number): Promise<{ success: boolean; message: string }> {
    const product = await this.findOne(id);
    await this.productRepository.remove(product);
    return { success: true, message: `Product ${id} deleted successfully` };
  }

  /**
   * Decrease stock when a product is sold
   * @param id Product ID
   * @param quantity Quantity to decrease
   * @throws BadRequestException if insufficient stock
   */
  async decreaseStock(id: number, quantity: number): Promise<Product> {
    const product = await this.findOne(id);

    if (product.stock < quantity) {
      throw new BadRequestException(
        `Insufficient stock. Available: ${product.stock}, Requested: ${quantity}`,
      );
    }

    product.stock -= quantity;
    return this.productRepository.save(product);
  }
}
