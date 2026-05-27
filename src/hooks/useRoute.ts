import { useEffect, useState } from "react";
import type { Route } from "../types";

export function useRoute() {
  const normalizePath = (path: string): Route => {
    if (path === "/sign-in" || path === "/profile") return path;
    return "/";
  };

  const [route, setRoute] = useState<Route>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (nextRoute: Route) => {
    window.history.pushState({}, "", nextRoute);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { route, navigate };
}
