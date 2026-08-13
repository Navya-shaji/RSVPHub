import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/userRepository';
import { UnauthorizedError } from './eventService';
import { UserWithoutPassword } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'rsvp_tracker_secret_key';

const authService = {
  
  async login(email: string, password: string): Promise<{ token: string; user: UserWithoutPassword }> {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    
    if (!user.password_hash) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      throw new UnauthorizedError('Invalid email or password');
    }

    
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    
    const { password_hash, ...userWithoutPassword } = user;

    return {
      token,
      user: userWithoutPassword
    };
  },

  
  verifyToken(token: string): { id: number; email: string } {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: number; email: string };
      return decoded;
    } catch (error) {
      throw new UnauthorizedError('Invalid or expired token');
    }
  }
};

export default authService;
