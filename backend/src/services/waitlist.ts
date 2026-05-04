import type { Env, WaitlistEntry, WaitlistResult } from "../types";

/**
 * Waitlist service — abstracts persistence logic.
 * Currently returns a mock response.
 * Replace the implementation with D1 queries when the database is ready.
 */
export async function addToWaitlist(
  _env: Env,
  entry: WaitlistEntry
): Promise<WaitlistResult> {
  // TODO: Replace with D1 insert
  // const stmt = env.DB.prepare("INSERT INTO waitlist (email) VALUES (?)");
  // await stmt.bind(entry.email).run();

  console.log(`[mock] Added ${entry.email} to waitlist`);

  return {
    success: true,
    message: "You've been added to the waitlist!",
  };
}
