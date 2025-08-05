import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import bcrypt from 'bcrypt';
import sql from 'mssql';
import { fetchUsersbyEmail } from './app/lib/data';


// Usage example in your authorize function:
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        // Connect to MSSQL

        const userArray = await fetchUsersbyEmail(credentials.email)
        const user = userArray[0]

        if (!user) return null;

        if (typeof credentials?.password !== 'string') {
          return null;
          }

    const passwordMatch = await bcrypt.compare(credentials.password, user.password_hash);
       
        
        if (passwordMatch)  return {
          user_id: user.user_id,
          name: user.name,
          email: user.email,
          permissions: user.permissions ?? null, 
        };
    
        console.log('Invalid credentials');
        return null;

      },
    }),
  ],
});