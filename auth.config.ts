import type { NextAuthConfig } from 'next-auth';
import { fetchUsersbyEmail } from './app/lib/data';

// Export the authentication configuration object

export const authConfig = {
  // Custom sign-in page route
  pages: {
    signIn: '/login',
    //signUp: '/signup',
  },
  // Callback functions for authentication events
  callbacks: {
    // Authorization logic for protected routes
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user; // Check if user is authenticated
      const isOnHome = nextUrl.pathname.startsWith('/navigation/home'); // Check if user is on home route

      // If user is on home, only allow access if logged in
      if (isOnHome) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } 
      // If user is logged in and not on home, redirect to home
      /*else if (isLoggedIn) {
        return Response.redirect(new URL('/navigation/home', nextUrl));
      }*/
      // Allow access to all other routes
      return true;
    },
  },
  providers: [], // Authentication providers (empty for now, add providers here)
} satisfies NextAuthConfig;