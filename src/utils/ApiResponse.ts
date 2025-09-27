import { ApiResponse } from '../types';

export class ApiResponseHelper {
  public static success<T>(data: T, message: string = 'Success'): ApiResponse<T> {
    return {
      success: true,
      message,
      data
    };
  }

  public static error(message: string, error?: string): ApiResponse {
    return {
      success: false,
      message,
      error
    };
  }
}
