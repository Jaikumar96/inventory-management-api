export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
} as const;

export const ERROR_MESSAGES = {
  PRODUCT_NOT_FOUND: 'Product not found',
  INSUFFICIENT_STOCK: 'Insufficient stock available',
  INVALID_QUANTITY: 'Quantity must be a positive number',
  INVALID_STOCK_QUANTITY: 'Stock quantity cannot be negative',
  PRODUCT_NAME_REQUIRED: 'Product name is required',
  PRODUCT_DESCRIPTION_REQUIRED: 'Product description is required'
} as const;

export const SUCCESS_MESSAGES = {
  PRODUCT_CREATED: 'Product created successfully',
  PRODUCT_UPDATED: 'Product updated successfully',
  PRODUCT_DELETED: 'Product deleted successfully',
  STOCK_INCREASED: 'Stock increased successfully',
  STOCK_DECREASED: 'Stock decreased successfully'
} as const;
