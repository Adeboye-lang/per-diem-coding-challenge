import { ErrorRequestHandler, Request, Response, NextFunction } from 'express';

export const errorHandler: ErrorRequestHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack || err);
  
  // If Square API error
  if (err.errors && Array.isArray(err.errors)) {
      const squareError = err.errors[0];
      return res.status(err.statusCode || 500).json({
          message: squareError.detail || 'Square API Error',
          code: squareError.code || 'SQUARE_ERROR',
          details: err.errors
      });
  }
  
  const statusCode = err.statusCode || err.status || 500;
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
    code: err.code || 'INTERNAL_ERROR',
    details: err.details || null
  });
};
