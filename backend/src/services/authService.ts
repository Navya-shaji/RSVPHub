import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/userRepository';
import { UnauthorizedError } from './eventService';
import { UserWithoutPassword } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'rsvp_tracker_secret_key';

const authService = {
  /**
   * Log in a user by comparing email and password.
   * On success, signs and returns a JWT along with the user details (no password hash).
   * @param email 
   * @param password 
   * @returns 
   */
  async login(email: string, password: string): Promise<{ token: string; user: UserWithoutPassword }> {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // If database password hash is missing/null, reject access
    if (!user.password_hash) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    // Return token and user details without password_hash
    const { password_hash, ...userWithoutPassword } = user;

    return {
      token,
      user: userWithoutPassword
    };
  },

  /**
   * Verify a JWT token and return the payload.
   * Throws UnauthorizedError on failure.
   * @param token 
   * @returns 
   */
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
