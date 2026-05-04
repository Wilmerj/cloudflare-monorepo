import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Env } from "./types";
import { addToWaitlist } from "./services/waitlist";

const app = new Hono<{ Bindings: Env }>();

// --------------- Middleware ---------------

app.use(
  "*",
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  })
);

// --------------- Routes ---------------

app.get("/health", (c) => {
  return c.json({ status: "ok" });
});

app.post("/waitlist", async (c) => {
  const body = await c.req.json<{ email?: string }>().catch(() => ({} as { email?: string }));

  const email = body.email;

  if (!email || typeof email !== "string") {
    return c.json({ success: false, message: "Email is required." }, 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return c.json({ success: false, message: "Invalid email address." }, 400);
  }

  const result = await addToWaitlist(c.env, { email });
  return c.json(result, result.success ? 200 : 500);
});

export default app;
