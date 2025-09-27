import { Router } from 'express';
import { ProductController } from '../controllers/ProductController';
import { ProductService } from '../services/ProductService';
import { validateCreateProduct, validateUpdateProduct, validateStockUpdate } from '../middleware/validator';

const router = Router();
const productService = new ProductService();
const productController = new ProductController(productService);

// Core CRUD routes
router.post('/', validateCreateProduct, productController.createProduct);
router.get('/', productController.getAllProducts);
router.get('/low-stock', productController.getLowStockProducts); // Bonus feature
router.get('/:id', productController.getProductById);
router.put('/:id', validateUpdateProduct, productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

// Stock management routes
router.patch('/:id/increase-stock', validateStockUpdate, productController.increaseStock);
router.patch('/:id/decrease-stock', validateStockUpdate, productController.decreaseStock);

export { router as productRoutes };
