import mysql from 'mysql2/promise';

const isTiDB = process.env.DB_HOST && process.env.DB_HOST.includes('tidbcloud.com');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'rsvp_tracker',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: isTiDB ? { minVersion: 'TLSv1.2' } : undefined
});

export default pool;
