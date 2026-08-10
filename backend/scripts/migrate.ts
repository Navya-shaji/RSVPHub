import fs from 'fs';
import path from 'path';
import pool from '../src/config/db';

async function runMigrations(): Promise<void> {
  const migrationsDir = path.join(__dirname, '../migrations');

  try {
    // Read all files in the migrations directory
    const files = await fs.promises.readdir(migrationsDir);
    
    // Filter for .sql files and sort them alphabetically to ensure correct ordering
    const sqlFiles = files
      .filter(file => file.endsWith('.sql'))
      .sort();

    console.log(`Found ${sqlFiles.length} migration file(s) to process.`);

    for (const file of sqlFiles) {
      const filePath = path.join(migrationsDir, file);
      const content = await fs.promises.readFile(filePath, 'utf8');

      // Split the migration file content into individual SQL statements by ';'
      const statements = content
        .split(';')
        .map(stmt => stmt.trim())
        .filter(stmt => stmt.length > 0);

      console.log(`Applying migration: ${file} (${statements.length} statements)...`);

      // Run statements sequentially
      for (const statement of statements) {
        await pool.query(statement);
      }

      console.log(`Successfully applied: ${file}`);
    }

    console.log('All migrations completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  } finally {
    try {
      await pool.end();
    } catch (err) {
      console.error('Error closing the database pool:', err);
    }
  }
}

runMigrations();
