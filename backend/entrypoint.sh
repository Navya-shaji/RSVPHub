#!/bin/sh

# Poll until MySQL connection succeeds and create database
echo "Waiting for database to be ready..."

node -e "
const mysql = require('mysql2/promise');
async function check() {
  const isTiDB = (process.env.DB_HOST || '').includes('tidbcloud.com');
  const config = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    ssl: isTiDB ? { minVersion: 'TLSv1.2' } : undefined
  };
  
  while (true) {
    try {
      const connection = await mysql.createConnection(config);
      console.log('Connected to MySQL successfully.');
      
      const dbName = process.env.DB_NAME || 'rsvp_tracker';
      await connection.query('CREATE DATABASE IF NOT EXISTS ' + dbName);
      console.log('Database ' + dbName + ' verified/created.');
      
      await connection.end();
      break;
    } catch (err) {
      console.log('MySQL not ready yet, retrying in 2 seconds...', err.message);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
}
check().catch(err => {
  console.error(err);
  process.exit(1);
});
"

# Run migrations
echo "Running migrations..."
node scripts/migrate.js

# Run seeding
echo "Running seeding..."
node seeds/seed.js

# Start server
echo "Starting server..."
exec node src/server.js
