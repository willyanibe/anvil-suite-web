"use client";

export const dynamic = "force-dynamic";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabaseBrowser } from "@/lib/supabaseBrowser";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setSubmitting(true);
    const supabase = getSupabaseBrowser();
    try {
      if (mode === "login") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        router.replace("/dashboard");
      } else {
        const { error: signUpError } = await supabase.auth.signUp({ email, password });
        if (signUpError) throw signUpError;
        setInfo("Check your email to confirm your account before signing in.");
      }
    } catch {
      setError(mode === "login" ? "Invalid email or password." : "Could not create account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper">
      <header className="mx-auto max-w-3xl px-6 py-6">
        <Link href="/" className="font-display text-sm tracking-tight text-ink">
          Anvil Suite
        </Link>
      </header>

      <div className="mx-auto flex max-w-sm flex-col px-6 pt-16">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-dim">
          {mode === "login" ? "Sign in" : "Create account"}
        </p>
        <h1 className="font-display text-2xl font-medium text-ink">
          {mode === "login" ? "Welcome back." : "Set up your account."}
        </h1>
        <p className="mt-2 text-sm text-ink-dim">
          {mode === "login"
            ? "Access your Anvil Suite license and seats."
            : "You'll link a purchase to it on the next step."}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-mono text-xs uppercase tracking-wide text-ink-dim">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded border border-line bg-paper-raised px-3 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-mono text-xs uppercase tracking-wide text-ink-dim">Password</span>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded border border-line bg-paper-raised px-3 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          </label>

          {error && <p className="text-sm text-danger">{error}</p>}
          {info && <p className="text-sm text-accent">{info}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 rounded bg-accent px-4 py-2.5 font-mono text-sm text-paper disabled:opacity-50"
          >
            {mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
          className="mt-5 text-left text-sm text-ink-dim hover:text-ink"
        >
          {mode === "login" ? "Need an account? Create one" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}