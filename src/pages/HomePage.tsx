import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Feather, Lock, Moon, Sparkles, Sun, UserRound } from "lucide-react";
import { getJots, getPublicJots, getUser, type JotEntry, type UserProfile } from "../../lib/localStorage";
import { seedPosts } from "../constants";
import type { Route } from "../types";
import { getJournalStreak } from "../utils/jotMetrics";
import { FloatingJotComposer } from "../components/FloatingJotComposer";
import { NavLink } from "../components/NavLink";

export function HomePage({
  navigate,
  theme,
  toggleTheme,
}: {
  navigate: (route: Route) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}) {
  const [posts, setPosts] = useState<JotEntry[]>(seedPosts);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [allEntries, setAllEntries] = useState<JotEntry[]>([]);

  useEffect(() => {
    const savedPosts = getPublicJots();
    setPosts(savedPosts.length ? savedPosts : seedPosts);
    setAllEntries(getJots());
    setUser(getUser());
  }, []);

  const stats = useMemo(
    () => [
      { label: "Jots shared", value: allEntries.filter((entry) => entry.kind === "jot").length.toString() },
      { label: "Journal streak", value: getJournalStreak(allEntries.filter((entry) => entry.kind === "journal")).toString() },
      { label: "Theme", value: theme === "dark" ? "Dark" : "Light" },
    ],
    [allEntries, theme]
  );

  return (
    <main className="app-shell px-4 py-5 sm:px-6 lg:px-8">
      <nav className="glass-nav sticky top-5 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <NavLink to="/" navigate={navigate} className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-foreground text-background">
            <Feather className="size-5" />
          </span>
          <span className="text-xl font-semibold">Jot</span>
        </NavLink>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="glass-button flex size-11 items-center justify-center" aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <NavLink to="/sign-in" navigate={navigate} className="glass-button hidden px-5 py-3 text-sm font-medium sm:inline-flex">
            Sign in
          </NavLink>
          <NavLink to="/profile" navigate={navigate} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background">
            My Profile <ArrowRight className="size-4" />
          </NavLink>
        </div>
      </nav>

      <section className="mx-auto grid min-h-[calc(100vh-92px)] max-w-7xl grid-cols-1 gap-6 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-4 py-2 text-sm text-[color:var(--muted)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <Sparkles className="size-4 text-[color:var(--gold)]" />
            Fast capture for thoughts, ideas, links, reminders, and emotions
          </div>
          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">It starts with a Jot.</h1>
            <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)]">Drop a jot from anywhere, share what you want, and watch your profile turn into a living activity map.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <NavLink to="/profile" navigate={navigate} className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-6 py-4 font-semibold text-white shadow-lg shadow-teal-900/10">
              My profile <ArrowRight className="size-4" />
            </NavLink>
            <NavLink to="/sign-in" navigate={navigate} className="glass-button inline-flex items-center justify-center gap-2 px-6 py-4 font-semibold">
              Create Jot Account <UserRound className="size-4" />
            </NavLink>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-2">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card px-4 py-4">
                <div className="text-2xl font-semibold">{stat.value}</div>
                <div className="mt-1 text-xs text-[color:var(--muted)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between px-1">
            <div>
              <p className="text-sm text-[color:var(--muted)]">Explore</p>
              <h2 className="text-2xl font-semibold">Latest jots</h2>
            </div>
          </div>
          <div className="public-feed-scroll space-y-4">
            {posts.map((post) => (
              <article key={post.id} className="glass-card overflow-hidden p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-full bg-[color:var(--accent)] font-semibold text-white">{(user?.name ?? "J").slice(0, 1).toUpperCase()}</div>
                  <div>
                    <p className="font-semibold">{user?.name ?? "Jot Founder"}</p>
                    <p className="text-sm text-[color:var(--muted)]">{new Date(post.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <h3 className="text-xl font-semibold">{post.title}</h3>
                <p className="mt-2 leading-7 text-[color:var(--muted)]">{post.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FloatingJotComposer
        onSaved={(entry) => {
          setAllEntries((current) => [entry, ...current]);
          if (entry.visibility === "public") {
            setPosts((current) => [entry, ...current.filter((post) => !post.id.startsWith("seed-"))]);
          }
        }}
      />
    </main>
  );
}
