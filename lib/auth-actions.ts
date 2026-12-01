"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

// Used by the login form with useActionState
export async function authenticate(
  _prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: (formData.get("redirectTo") as string) || "/meetings",
    });
  } catch (error) {
    // Wrong email/password: show a message on the form
    if (error instanceof AuthError) {
      return error.type === "CredentialsSignin"
        ? "Invalid email or password."
        : "Something went wrong. Please try again.";
    }
    // Anything else (including the redirect after a successful login) must be re-thrown
    throw error;
  }
}

export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: "/" });
}
