import { Request, Response, NextFunction } from 'express';


export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  
  console.error(err);

  
  if (err && err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ message: 'Conflict: Record already exists.' });
  }

  const status = err.status || 500;
  const message = status === 500 ? 'Internal server error' : err.message;

  return res.status(status).json({ message });
}

export default errorHandler;
