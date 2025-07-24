import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { z } from 'zod';
import type { User } from '@/app/lib/definitions';
import bcrypt from 'bcrypt';
import sql from 'mssql';

// Example MSSQL config object
const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER, // e.g. 'localhost'
  database: process.env.DB_NAME,
  options: {
    encrypt: true, // for Azure
    trustServerCertificate: true, // change to true for local dev / self-signed certs
  },
};

// Connect to MSSQL
async function connectToDatabase() {
  try {
    await sql.connect(config);
    return sql;
  } catch (err) {
    console.error('Database connection failed:', err);
    throw err;
  }
}

// Usage example in your authorize function:
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        // Connect to MSSQL
        const db = await connectToDatabase();

        // Query user by email
        const result = await db.query`SELECT * FROM Users WHERE email = ${credentials.email}`;
        const user = result.recordset[0];

        // Check password, etc.
        // ...

        return user || null;
      },
    }),
  ],
});