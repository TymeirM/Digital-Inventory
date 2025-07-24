import type { NextAuthConfig } from 'next-auth';

// Export the authentication configuration object
export const authConfig = {
  // Custom sign-in page route
  pages: {
    signIn: '/login',
  },
  // Callback functions for authentication events
  callbacks: {
    // Authorization logic for protected routes
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user; // Check if user is authenticated
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard'); // Check if user is on dashboard route

      // If user is on dashboard, only allow access if logged in
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } 
      // If user is logged in and not on dashboard, redirect to dashboard
      else if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }
      // Allow access to all other routes
      return true;
    },
  },
  providers: [], // Authentication providers (empty for now, add providers here)
} satisfies NextAuthConfig;