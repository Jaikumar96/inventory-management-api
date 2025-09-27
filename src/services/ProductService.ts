import { ProductModel } from '../models/Product';
import { CreateProductRequest, UpdateProductRequest, Product } from '../types';
import { AppError } from '../middleware/errorHandler';
import { HTTP_STATUS, ERROR_MESSAGES } from '../utils/constants';

export class ProductService {
  private products: Map<string, ProductModel> = new Map();

  public createProduct(data: CreateProductRequest): Product {
    const product = new ProductModel(data);
    this.products.set(product.id, product);
    return product.toJSON();
  }

  public getAllProducts(): Product[] {
    return Array.from(this.products.values()).map(product => product.toJSON());
  }

  public getProductById(id: string): Product {
    const product = this.products.get(id);
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }
    return product.toJSON();
  }

  public updateProduct(id: string, data: UpdateProductRequest): Product {
    const product = this.products.get(id);
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }
    product.update(data);
    return product.toJSON();
  }

  public deleteProduct(id: string): void {
    const product = this.products.get(id);
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }
    this.products.delete(id);
  }

  public increaseStock(id: string, quantity: number): Product {
    const product = this.products.get(id);
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }
    const newStock = product.stock_quantity + quantity;
    product.updateStock(newStock);
    return product.toJSON();
  }

  public decreaseStock(id: string, quantity: number): Product {
    const product = this.products.get(id);
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }
    if (product.stock_quantity < quantity) {
      throw new AppError(
        `${ERROR_MESSAGES.INSUFFICIENT_STOCK}. Available: ${product.stock_quantity}, Requested: ${quantity}`,
        HTTP_STATUS.BAD_REQUEST
      );
    }
    const newStock = product.stock_quantity - quantity;
    product.updateStock(newStock);
    return product.toJSON();
  }

  public getLowStockProducts(): Product[] {
    return Array.from(this.products.values())
      .filter(product => product.isLowStock())
      .map(product => product.toJSON());
  }

  public clearAllProducts(): void {
    this.products.clear();
  }
}
