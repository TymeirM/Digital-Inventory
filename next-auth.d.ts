// next-auth.d.ts
import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    user?: {
      id?: string;
      name?: string | null;
      email?: string | null;
      permissions?: string | null; 
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    permissions?: string | null; 
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    permissions?: string | null; 
  }
}
