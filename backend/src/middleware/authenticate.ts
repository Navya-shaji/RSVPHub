import { Request, Response, NextFunction } from 'express';
import authService from '../services/authService';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    email: string;
  };
}

/**
 * Middleware to authenticate requests using JWT Bearer tokens.
 * Attaches the authenticated user payload { id, email } to req.user.
 */
export function authenticate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication token missing or malformed' });
  }

  const token = authHeader.substring(7); // Get the token after "Bearer "

  try {
    const decoded = authService.verifyToken(token);
    req.user = {
      id: decoded.id,
      email: decoded.email
    };
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized: Invalid or expired token' });
  }
}
export default authenticate;
