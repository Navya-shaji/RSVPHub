import bcrypt from 'bcrypt';
import pool from '../src/config/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

async function seed() {
  console.log('Seeding initial users...');
  
  const usersToSeed = [
    { name: 'Navya', email: 'navya@example.com', password: 'password123' },
    { name: 'Amal', email: 'amal@example.com', password: 'password123' },
    { name: 'Abhishek', email: 'abhishek@example.com', password: 'password123' }
  ];

  try {
    const saltRounds = 10;

    for (const user of usersToSeed) {
      
      const [rows] = await pool.query<RowDataPacket[]>(
        'SELECT id FROM users WHERE email = ?',
        [user.email]
      );

      if (rows.length > 0) {
        console.log(`User with email ${user.email} already exists. Skipping.`);
        continue;
      }

      
      const passwordHash = await bcrypt.hash(user.password, saltRounds);
      await pool.query<ResultSetHeader>(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
        [user.name, user.email, passwordHash]
      );
      
      console.log(`Seeded user: ${user.email}`);
    }

    console.log('Database seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  } finally {
    try {
      await pool.end();
    } catch (err) {
      console.error('Error closing the database pool:', err);
    }
  }
}

seed();
