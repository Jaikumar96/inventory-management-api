import { Request, Response, NextFunction } from 'express';
import { ApiResponseHelper } from '../utils/ApiResponse';
import { HTTP_STATUS } from '../utils/constants';

export class AppError extends Error {
  public statusCode: number;
  public details?: any;

  constructor(message: string, statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.name = 'AppError';
  }
}

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error(`Error: ${error.message}`);

  if (error instanceof AppError) {
    res.status(error.statusCode).json(
      ApiResponseHelper.error(error.message, error.details)
    );
    return;
  }

  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(
    ApiResponseHelper.error('Internal server error')
  );
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
