import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';
import { HTTP_STATUS, ERROR_MESSAGES } from '../utils/constants';

const createProductSchema = Joi.object({
  name: Joi.string().required().trim().min(1).max(255),
  description: Joi.string().required().trim().min(1).max(1000),
  stock_quantity: Joi.number().integer().min(0).required(),
  low_stock_threshold: Joi.number().integer().min(0).optional()
});

const updateProductSchema = Joi.object({
  name: Joi.string().trim().min(1).max(255).optional(),
  description: Joi.string().trim().min(1).max(1000).optional(),
  stock_quantity: Joi.number().integer().min(0).optional(),
  low_stock_threshold: Joi.number().integer().min(0).optional()
});

const stockUpdateSchema = Joi.object({
  quantity: Joi.number().integer().min(1).required()
});

export const validateCreateProduct = (req: Request, res: Response, next: NextFunction) => {
  const { error } = createProductSchema.validate(req.body);
  if (error) {
    throw new AppError(error.details[0].message, HTTP_STATUS.BAD_REQUEST);
  }
  next();
};

export const validateUpdateProduct = (req: Request, res: Response, next: NextFunction) => {
  const { error } = updateProductSchema.validate(req.body);
  if (error) {
    throw new AppError(error.details[0].message, HTTP_STATUS.BAD_REQUEST);
  }
  next();
};

export const validateStockUpdate = (req: Request, res: Response, next: NextFunction) => {
  const { error } = stockUpdateSchema.validate(req.body);
  if (error) {
    throw new AppError(error.details[0].message, HTTP_STATUS.BAD_REQUEST);
  }
  next();
};
