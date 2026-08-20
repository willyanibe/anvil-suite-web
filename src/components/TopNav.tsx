"use client";

import Link from "next/link";
import { getSupabaseBrowser } from "@/lib/supabaseBrowser";
import { useAuth } from "@/lib/authContext";

export function TopNav() {
  const { user } = useAuth();

  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
        <Link href="/dashboard" className="font-display text-sm tracking-tight text-ink">
          Anvil Suite
        </Link>
        {user && (
          <div className="flex items-center gap-4 font-mono text-sm text-ink-dim">
            <span>{user.email}</span>
            <button
              onClick={() => getSupabaseBrowser().auth.signOut()}
              className="rounded border border-line px-3 py-1.5 text-ink hover:bg-black/[0.02]"
            >
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}