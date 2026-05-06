/**
 * CreateProductDto
 * Data Transfer Object for creating a new product
 */
export class CreateProductDto {
  /**
   * Product name
   * @example "Laptop Dell XPS 13"
   */
  name: string;

  /**
   * Product price in COP
   * @example 3500000
   */
  price: number;

  /**
   * Available stock quantity
   * @example 10
   */
  stock: number;

  /**
   * Product description (optional)
   * @example "High-performance laptop for professionals"
   */
  description?: string;
}
