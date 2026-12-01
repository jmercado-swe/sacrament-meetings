import type { NextAuthConfig } from "next-auth";

// Light settings shared with proxy.ts. No database or bcrypt code here,
// so it stays small and safe to run before every request.
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const path = nextUrl.pathname;

      // Leader pages: creating and editing meetings
      const isLeaderPage =
        path === "/meetings/new" || /^\/meetings\/[^/]+\/edit$/.test(path);
      if (isLeaderPage) {
        return isLoggedIn; // false sends the user to /login
      }

      // Already signed in? Skip the login page.
      if (path === "/login" && isLoggedIn) {
        return Response.redirect(new URL("/meetings", nextUrl));
      }

      return true;
    },
  },
  providers: [], // added in auth.ts
} satisfies NextAuthConfig;
