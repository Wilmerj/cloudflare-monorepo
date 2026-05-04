import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8787";

export default function App() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch(`${API_URL}/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data: { success: boolean; message: string } = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage(data.message);
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message);
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="container">
      <main className="card">
        <div className="brand">
          <h1>Waitly</h1>
          <p className="subtitle">
            Be the first to know when <strong>Clozi</strong> launches. Join the
            waitlist and get early access.
          </p>
        </div>

        {status === "success" ? (
          <div className="success-box">
            <span className="check">&#10003;</span>
            <p>{message}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form">
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={status === "loading"}
            />
            <button type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Joining..." : "Join Waitlist"}
            </button>

            {status === "error" && <p className="error-msg">{message}</p>}
          </form>
        )}
      </main>

      <footer className="footer">
        <p>Powered by Cloudflare Workers</p>
      </footer>
    </div>
  );
}
