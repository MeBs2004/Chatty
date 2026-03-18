import React from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Button } from "../components/Button.jsx";
import { Input } from "../components/Input.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const pwd = password;

    if (trimmedName.length < 2) {
      toast.error("Please enter your full name");
      return;
    }
    if (!trimmedEmail.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    if (pwd.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await signup({ name: trimmedName, email: trimmedEmail, password: pwd });
      toast.success("Account created");
      navigate("/app", { replace: true });
    } catch (err) {
      const msg = err?.response?.data?.message || "Signup failed";
      const details =
        msg === "Email already in use"
          ? "Try a different email (tip: add +demo, e.g. bharat+demo@gmail.com)"
          : msg;
      setError(msg);
      toast.error(details);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--fg)] grid place-items-center px-6">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Link to="/" className="text-sm text-slate-400 hover:text-slate-200">
            ← Back
          </Link>
        </div>

        <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-6 shadow-2xl shadow-[color:var(--shadow)]">
          <h1 className="text-2xl font-semibold tracking-tight">Create account</h1>
          <p className="mt-1 text-sm text-[color:var(--muted)]">
            Your workspace for fast, clean conversations.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <Input
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Bharat Sharma"
              required
            />
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              required
            />

            {error ? (
              <div className="text-sm text-rose-300">
                {error}
                {error === "Email already in use" ? (
                  <div className="mt-1 text-xs text-slate-500">
                    Tip: use a different email, or add <span className="text-slate-300">+demo</span>{" "}
                    to yours.
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                Password must be at least 8 characters.
              </div>
            )}

            <Button type="submit" className="w-full" size="lg" disabled={submitting}>
              {submitting ? "Creating…" : "Create account"}
            </Button>
          </form>

          <div className="mt-5 text-sm text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="text-brand-400 hover:text-brand-300">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

