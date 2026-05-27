import type { ReactNode } from "react";
import type { Route } from "../types";

export function NavLink({
  to,
  navigate,
  className,
  children,
}: {
  to: Route;
  navigate: (route: Route) => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
