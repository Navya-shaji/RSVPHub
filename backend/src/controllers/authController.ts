import { Request, Response, NextFunction } from 'express';
import authService from '../services/authService';

const authController = {
  /**
   * Process login request.
   * Parses body details, executes login check, and returns auth token.
   * @param req 
   * @param res 
   * @param next 
   */
  async login(req: Request, res: Response, next: NextFunction) {
    const { email, password } = req.body;
    try {
      const result = await authService.login(email, password);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
};

export default authController;
