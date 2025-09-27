import { Request, Response, NextFunction } from 'express';
import { ProductService } from '../services/ProductService';
import { ApiResponseHelper } from '../utils/ApiResponse';
import { HTTP_STATUS, SUCCESS_MESSAGES } from '../utils/constants';
import { asyncHandler } from '../middleware/errorHandler';

export class ProductController {
  constructor(private productService: ProductService) {}

  public createProduct = asyncHandler(async (req: Request, res: Response) => {
    const product = this.productService.createProduct(req.body);
    res.status(HTTP_STATUS.CREATED).json(
      ApiResponseHelper.success(product, SUCCESS_MESSAGES.PRODUCT_CREATED)
    );
  });

  public getAllProducts = asyncHandler(async (req: Request, res: Response) => {
    const products = this.productService.getAllProducts();
    res.status(HTTP_STATUS.OK).json(
      ApiResponseHelper.success(products, `Found ${products.length} products`)
    );
  });

  public getProductById = asyncHandler(async (req: Request, res: Response) => {
    const product = this.productService.getProductById(req.params.id);
    res.status(HTTP_STATUS.OK).json(
      ApiResponseHelper.success(product, 'Product retrieved successfully')
    );
  });

  public updateProduct = asyncHandler(async (req: Request, res: Response) => {
    const product = this.productService.updateProduct(req.params.id, req.body);
    res.status(HTTP_STATUS.OK).json(
      ApiResponseHelper.success(product, SUCCESS_MESSAGES.PRODUCT_UPDATED)
    );
  });

  public deleteProduct = asyncHandler(async (req: Request, res: Response) => {
    this.productService.deleteProduct(req.params.id);
    res.status(HTTP_STATUS.OK).json(
      ApiResponseHelper.success(null, SUCCESS_MESSAGES.PRODUCT_DELETED)
    );
  });

  public increaseStock = asyncHandler(async (req: Request, res: Response) => {
    const product = this.productService.increaseStock(req.params.id, req.body.quantity);
    res.status(HTTP_STATUS.OK).json(
      ApiResponseHelper.success(product, SUCCESS_MESSAGES.STOCK_INCREASED)
    );
  });

  public decreaseStock = asyncHandler(async (req: Request, res: Response) => {
    const product = this.productService.decreaseStock(req.params.id, req.body.quantity);
    res.status(HTTP_STATUS.OK).json(
      ApiResponseHelper.success(product, SUCCESS_MESSAGES.STOCK_DECREASED)
    );
  });

  public getLowStockProducts = asyncHandler(async (req: Request, res: Response) => {
    const products = this.productService.getLowStockProducts();
    res.status(HTTP_STATUS.OK).json(
      ApiResponseHelper.success(products, `Found ${products.length} low stock products`)
    );
  });
}
