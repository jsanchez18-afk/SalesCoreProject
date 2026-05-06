/**
 * UpdateProductDto
 * Data Transfer Object for updating a product
 * All fields are optional
 */
export class UpdateProductDto {
  /**
   * Product name (optional)
   */
  name?: string;

  /**
   * Product price (optional)
   */
  price?: number;

  /**
   * Available stock quantity (optional)
   */
  stock?: number;

  /**
   * Product description (optional)
   */
  description?: string;
}
