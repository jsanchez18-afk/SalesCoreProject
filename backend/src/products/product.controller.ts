import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

/**
 * ProductController
 * Handles HTTP requests for product-related operations
 */
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  /**
   * GET /products
   * Retrieve all products
   */
  @Get()
  findAll() {
    return this.productService.findAll();
  }

  /**
   * GET /products/:id
   * Retrieve a specific product by ID
   * @param id Product ID
   */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productService.findOne(id);
  }

  /**
   * POST /products
   * Create a new product
   * @param createProductDto Product data
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createProductDto: CreateProductDto) {
    return this.productService.create(createProductDto);
  }

  /**
   * PUT /products/:id
   * Update an existing product
   * @param id Product ID
   * @param updateProductDto Updated product data
   */
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productService.update(id, updateProductDto);
  }

  /**
   * DELETE /products/:id
   * Delete a product
   * @param id Product ID
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productService.remove(id);
  }

  /**
   * POST /products/sell
   * Process a sale for multiple products and create an invoice response
   */
  @Post('sell')
  async createInvoice(
    @Body()
    invoiceData: {
      cart: { id: number; quantity: number }[];
      customer: { name: string; email: string; phone?: string; company?: string };
      invoiceDate: string;
    },
  ) {
    const { cart, customer, invoiceDate } = invoiceData;

    if (!cart || !Array.isArray(cart) || cart.length === 0) {
      throw new BadRequestException('El carrito está vacío');
    }

    const soldItems = [];
    let total = 0;

    for (const item of cart) {
      if (!item.id || !item.quantity || item.quantity <= 0) {
        throw new BadRequestException('Cantidad inválida en el carrito');
      }

      const product = await this.productService.findOne(item.id);

      if (!product || product.stock < item.quantity) {
        throw new BadRequestException(
          `Stock insuficiente para ${product?.name || 'producto'}`,
        );
      }

      await this.productService.decreaseStock(item.id, item.quantity);

      const price = Number(product.price);
      soldItems.push({
        id: product.id,
        name: product.name,
        price,
        quantity: item.quantity,
        subtotal: price * item.quantity,
      });
      total += price * item.quantity;
    }

    return {
      invoiceNumber: `INV-${Date.now()}`,
      date: invoiceDate || new Date().toISOString().split('T')[0],
      customer,
      items: soldItems,
      total,
      tax: Number((total * 0.19).toFixed(2)),
      grandTotal: Number((total * 1.19).toFixed(2)),
    };
  }
}
