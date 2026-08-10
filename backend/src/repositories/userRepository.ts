import db from '../config/db';
import { User, UserWithoutPassword } from '../types';
import { RowDataPacket } from 'mysql2';

interface UserRow extends RowDataPacket, User {}
interface UserWithoutPasswordRow extends RowDataPacket, UserWithoutPassword {}

const userRepository = {
  /**
   * Find a user by their email address.
   * Includes password_hash for authentication purposes.
   * @param email 
   * @returns 
   */
  async findByEmail(email: string): Promise<User | null> {
    const [rows] = await db.query<UserRow[]>(
      'SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  },

  /**
   * Find a user by their ID.
   * Excludes password_hash for security.
   * @param id 
   * @returns 
   */
  async findById(id: number): Promise<UserWithoutPassword | null> {
    const [rows] = await db.query<UserWithoutPasswordRow[]>(
      'SELECT id, name, email, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }
};

export default userRepository;
