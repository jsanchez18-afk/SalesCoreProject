import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Product Entity
 * Represents a product in the system
 */
@Entity('products')
export class Product {
  /**
   * Unique product identifier
   */
  @PrimaryGeneratedColumn()
  id: number;

  /**
   * Product name
   */
  @Column({ type: 'varchar', length: 255 })
  name: string;

  /**
   * Product price in COP (Colombian Pesos)
   */
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  /**
   * Available stock quantity
   */
  @Column({ type: 'int', default: 0 })
  stock: number;

  /**
   * Product description
   */
  @Column({ type: 'text', nullable: true })
  description: string;

  /**
   * Product creation timestamp
   */
  @CreateDateColumn()
  createdAt: Date;

  /**
   * Product last update timestamp
   */
  @UpdateDateColumn()
  updatedAt: Date;
}
