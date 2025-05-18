import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export function globalErrorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  // Handle Zod validation errors
  if (err instanceof ZodError) {
    res.status(400).json({
      errors: err.errors,
    });
    return;
  }

  if (err instanceof SyntaxError) {
    res.status(400).json({ errors: ['Invalid JSON format'] });
    return;
  }

  // Handle database connection errors
  if ('code' in err && err.code === 'ECONNREFUSED') {
    res.status(503).json({
      errors: ['Database service is currently unavailable'],
    });
    return;
  }

  console.error('Unhandled error:', err);

  // Default error response
  res.status(500).json({
    errors: ['Internal Server Error'],
  });
}
