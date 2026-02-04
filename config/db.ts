import 'server-only';

import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '@/config/schema';

// This function will only work on server
export function getDb() {
  if (typeof window !== 'undefined') {
    throw new Error('❌ Database can only be accessed on the server!');
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production',
  });

  return drizzle(pool, { schema });
}

// Create a singleton instance
const db = getDb();
export { db };
