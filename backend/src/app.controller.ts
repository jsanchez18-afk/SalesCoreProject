import { Controller, Get, Post, Body, Delete, Param, Put, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';

@Controller('products')
export class AppController {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  @Get()
  getAll() {
    return this.productRepo.find();
  }

  @Post()
  create(@Body() data: any) {
    return this.productRepo.save(data);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() data: any) {
    const product = await this.productRepo.findOneBy({ id });
    if (!product) {
      throw new BadRequestException('Producto no encontrado');
    }
    Object.assign(product, data);
    return this.productRepo.save(product);
  }

  @Post('sell')
  async createInvoice(@Body() invoiceData: { 
    cart: { id: number, quantity: number }[], 
    customer: { name: string, email: string, phone: string, company: string },
    invoiceDate: string 
  }) {
    const { cart, customer, invoiceDate } = invoiceData;
    const soldItems = [];
    let total = 0;

    for (const item of cart) {
      const product = await this.productRepo.findOneBy({ id: item.id });
      
      if (!product || product.stock < item.quantity) {
        throw new BadRequestException(`Stock insuficiente para ${product?.name || 'producto'}`);
      }

      product.stock -= item.quantity;
      await this.productRepo.save(product);

      soldItems.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        quantity: item.quantity,
        subtotal: Number(product.price) * item.quantity
      });
      total += Number(product.price) * item.quantity;
    }

    return {
      invoiceNumber: `INV-${Date.now()}`,
      date: invoiceDate || new Date().toISOString().split('T')[0],
      customer: customer,
      items: soldItems,
      total: total,
      tax: total * 0.19, 
      grandTotal: total * 1.19
    };
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.productRepo.delete(id);
  }
}