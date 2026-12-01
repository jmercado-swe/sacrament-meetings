import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// Runs before matching requests and redirects signed-out users away from leader pages
export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/meetings/new", "/meetings/:id/edit", "/login"],
};
