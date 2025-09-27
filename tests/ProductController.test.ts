import { ProductService } from '../src/services/ProductService';
import { AppError } from '../src/middleware/errorHandler';
import { ERROR_MESSAGES, HTTP_STATUS } from '../src/utils/constants';

describe('ProductService', () => {
  let productService: ProductService;

  beforeEach(() => {
    productService = new ProductService();
  });

  afterEach(() => {
    productService.clearAllProducts();
  });

  describe('createProduct', () => {
    it('should create a product successfully', () => {
      const productData = {
        name: 'Test Product',
        description: 'Test Description',
        stock_quantity: 100
      };

      const product = productService.createProduct(productData);

      expect(product.name).toBe(productData.name);
      expect(product.description).toBe(productData.description);
      expect(product.stock_quantity).toBe(productData.stock_quantity);
      expect(product.low_stock_threshold).toBe(10); // Default value
      expect(product.id).toBeDefined();
    });
  });

  describe('increaseStock', () => {
    it('should increase stock successfully', () => {
      const product = productService.createProduct({
        name: 'Test Product',
        description: 'Test Description',
        stock_quantity: 50
      });

      const updatedProduct = productService.increaseStock(product.id, 25);
      expect(updatedProduct.stock_quantity).toBe(75);
    });

    it('should throw error for non-existent product', () => {
      expect(() => {
        productService.increaseStock('non-existent-id', 10);
      }).toThrow(AppError);
    });
  });

  describe('decreaseStock', () => {
    it('should decrease stock successfully', () => {
      const product = productService.createProduct({
        name: 'Test Product',
        description: 'Test Description',
        stock_quantity: 50
      });

      const updatedProduct = productService.decreaseStock(product.id, 20);
      expect(updatedProduct.stock_quantity).toBe(30);
    });

    it('should throw error when insufficient stock', () => {
      const product = productService.createProduct({
        name: 'Test Product',
        description: 'Test Description',
        stock_quantity: 10
      });

      expect(() => {
        productService.decreaseStock(product.id, 15);
      }).toThrowError(/Insufficient stock available/);
    });

    it('should throw error for non-existent product', () => {
      expect(() => {
        productService.decreaseStock('non-existent-id', 5);
      }).toThrow(AppError);
    });

    it('should handle exact stock removal', () => {
      const product = productService.createProduct({
        name: 'Test Product',
        description: 'Test Description',
        stock_quantity: 25
      });

      const updatedProduct = productService.decreaseStock(product.id, 25);
      expect(updatedProduct.stock_quantity).toBe(0);
    });
  });

  describe('getLowStockProducts', () => {
    it('should return products below threshold', () => {
      productService.createProduct({
        name: 'Low Stock Product',
        description: 'Test Description',
        stock_quantity: 5,
        low_stock_threshold: 10
      });

      productService.createProduct({
        name: 'Normal Stock Product',
        description: 'Test Description',
        stock_quantity: 50,
        low_stock_threshold: 10
      });

      const lowStockProducts = productService.getLowStockProducts();
      expect(lowStockProducts).toHaveLength(1);
      expect(lowStockProducts[0].name).toBe('Low Stock Product');
    });
  });
});
