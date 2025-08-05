import type { NextAuthConfig } from 'next-auth';

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/login',
  },

  callbacks: {
    /**
     * 🔹 Add permissions to the JWT when the user first signs in
     */
    async jwt({ token, user }) {
      if (user) {
        token.permissions = (user as any).permissions ?? null;
      }
      return token;
    },

    /**
     * 🔹 Copy permissions from JWT to session
     */
    async session({ session, token }) {
      if (session.user) {
        session.user.permissions = token.permissions as string | null;
      }
      return session;
    },

    /**
     * 🔹 Authorization for protected routes
     */
    authorized({ auth, request: { nextUrl } }) {
      const user = auth?.user;
      const isLoggedIn = !!user;
      const permissions = user?.permissions ?? null;

      console.log(permissions)


      // Public pages allowed without login
     const publicPaths = ["/login", "/signup"];
    const pathname = nextUrl.pathname.replace(/\/$/, "") || "/"; // normalize

    // Public path if it's the root OR matches a known public path
    const isPublicPath =
      pathname === "/" || publicPaths.some((path) => pathname.startsWith(path));
      
      // 1️⃣ Not logged in → redirect to login if not on public path
      if ((!isLoggedIn )) 
        {
        if (!isPublicPath) {

          return Response.redirect(new URL("/login", nextUrl));
        }
        return true;
      }

      // 2️⃣ Logged in but NO permissions → redirect to verify
      if (!permissions || permissions === "NULL") {
     
        // Avoid infinite redirect loop if already on /verify
        if (!nextUrl.pathname.startsWith("/verify")) {
          return Response.redirect(new URL("/verify", nextUrl));
        }
        return true;
      }


      // 3️⃣ Logged in and has permissions → allow access
      return true;
    },
  },

  providers: [], // Add your providers (Credentials, etc.)
};