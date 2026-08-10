import { Request, Response, NextFunction } from 'express';

/**
 * Express error-handling middleware.
 * Formats errors, logs them server-side, and prevents leaking internal details to client.
 */
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  // Log the error server-side
  console.error(err);

  // If MySQL duplicate key entry error, return 409 Conflict
  if (err && err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ message: 'Conflict: Record already exists.' });
  }

  const status = err.status || 500;
  const message = status === 500 ? 'Internal server error' : err.message;

  return res.status(status).json({ message });
}

export default errorHandler;
