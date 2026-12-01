import { neon } from "@neondatabase/serverless";

export interface UserRecord {
  id: number;
  name: string;
  email: string;
  password: string; // bcrypt hash, never the real password
}

export async function getUserByEmail(
  email: string,
): Promise<UserRecord | null> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set.");
  }
  const sql = neon(url);

  const rows = await sql`
    SELECT id, name, email, password FROM users WHERE email = ${email.toLowerCase()}
  `;
  return (rows[0] as unknown as UserRecord | undefined) ?? null;
}
