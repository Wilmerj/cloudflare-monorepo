export interface Env {
  // D1 binding — uncomment when database is ready
  // DB: D1Database;
}

export interface WaitlistEntry {
  email: string;
}

export interface WaitlistResult {
  success: boolean;
  message: string;
}
