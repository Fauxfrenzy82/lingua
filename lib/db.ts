import { neon } from "@neondatabase/serverless";

/** Server-only Neon SQL client. Never import this module into a Client Component. */
export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not configured. LINGUA guest mode does not require a database.");
  return neon(connectionString);
}
