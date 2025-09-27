import { Product, CreateProductRequest, UpdateProductRequest } from '../types';
import { v4 as uuidv4 } from 'uuid';

export class ProductModel {
  public id: string;
  public name: string;
  public description: string;
  public stock_quantity: number;
  public low_stock_threshold: number;
  public created_at: Date;
  public updated_at: Date;

  constructor(data: CreateProductRequest) {
    this.id = uuidv4();
    this.name = data.name;
    this.description = data.description;
    this.stock_quantity = data.stock_quantity;
    this.low_stock_threshold = data.low_stock_threshold || 10;
    this.created_at = new Date();
    this.updated_at = new Date();
  }

  public update(data: UpdateProductRequest): void {
    if (data.name !== undefined) this.name = data.name;
    if (data.description !== undefined) this.description = data.description;
    if (data.stock_quantity !== undefined) this.stock_quantity = data.stock_quantity;
    if (data.low_stock_threshold !== undefined) this.low_stock_threshold = data.low_stock_threshold;
    this.updated_at = new Date();
  }

  public updateStock(quantity: number): void {
    this.stock_quantity = quantity;
    this.updated_at = new Date();
  }

  public isLowStock(): boolean {
    return this.stock_quantity < this.low_stock_threshold;
  }

  public toJSON(): Product {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      stock_quantity: this.stock_quantity,
      low_stock_threshold: this.low_stock_threshold,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }
}
