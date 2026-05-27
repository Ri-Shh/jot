import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, Mail, Moon, ShieldCheck, Sun, UserRound } from "lucide-react";
import { createSession } from "../../lib/localStorage";
import type { AuthMode, Route } from "../types";
import { NavLink } from "../components/NavLink";

export function AuthPage({ navigate, theme, toggleTheme }: { navigate: (route: Route) => void; theme: "light" | "dark"; toggleTheme: () => void }) {
  const [mode, setMode] = useState<AuthMode>("sign-up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createSession({ name: mode === "sign-up" ? name : undefined, email });
    navigate("/profile");
  };

  return (
    <main className="app-shell grid min-h-screen grid-cols-1 p-4 lg:grid-cols-[1fr_520px] lg:p-6">
      <section className="hidden min-h-full flex-col justify-between rounded-[32px] border border-white/40 bg-foreground p-10 text-background shadow-2xl dark:border-white/10 lg:flex">
        <NavLink to="/" navigate={navigate} className="inline-flex items-center gap-2 text-sm opacity-80">
          <ArrowLeft className="size-4" />
          Back to feed
        </NavLink>
        <div className="max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-sm">
            <ShieldCheck className="size-4 text-[color:var(--gold)]" />
            Local-first prototype
          </div>
          <h1 className="text-6xl font-semibold leading-[1.02]">A refined home for instant capture and private daily journals.</h1>
          <p className="text-lg leading-8 text-background/70">Sign up to create a profile, save jots quickly, protect sensitive notes, and build your private journal streak.</p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-sm">
          {["Fast jots", "Activity", "Daily streaks"].map((item) => (
            <div key={item} className="rounded-2xl border border-background/15 bg-background/10 p-4">
              {item}
            </div>
          ))}
        </div>
      </section>
      <section className="flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="mb-5 flex items-center justify-between">
            <NavLink to="/" navigate={navigate} className="glass-button flex size-11 items-center justify-center">
              <ArrowLeft className="size-5" />
            </NavLink>
            <button onClick={toggleTheme} className="glass-button flex size-11 items-center justify-center" aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
          </div>
          <div className="glass-panel p-6 sm:p-8">
            <div className="mb-8">
              <p className="text-sm font-medium text-[color:var(--accent)]">{mode === "sign-up" ? "Create your Jot identity" : "Welcome back"}</p>
              <h2 className="mt-2 text-4xl font-semibold">{mode === "sign-up" ? "Sign up" : "Sign in"}</h2>
              <p className="mt-3 leading-7 text-[color:var(--muted)]">This prototype stores your profile, jots, and private journals locally in the browser.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "sign-up" && (
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <UserRound className="size-4" />
                    Name
                  </span>
                  <input required value={name} onChange={(event) => setName(event.target.value)} className="glass-input focus-ring w-full px-4 py-3" placeholder="Aarav Mehta" />
                </label>
              )}
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <Mail className="size-4" />
                  Email
                </span>
                <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="glass-input focus-ring w-full px-4 py-3" placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className="mb-2 text-sm font-medium">Password</span>
                <input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="glass-input focus-ring w-full px-4 py-3" placeholder="Minimum 6 characters" />
              </label>
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-5 py-4 font-semibold text-white shadow-lg shadow-teal-900/10">
                Continue to profile <ArrowRight className="size-4" />
              </button>
            </form>
            <div className="mt-6 text-center text-sm text-[color:var(--muted)]">
              {mode === "sign-up" ? "Already have an account?" : "New to Jot?"}{" "}
              <button onClick={() => setMode(mode === "sign-up" ? "sign-in" : "sign-up")} className="font-semibold text-[color:var(--accent)]">
                {mode === "sign-up" ? "Sign in" : "Create one"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
