import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";

export type NilavuRoute =
  | "/"
  | "/research"
  | "/models"
  | "/proofspace"
  | "/data"
  | "/safety"
  | "/notes"
  | "/about"
  | "/principles";

const VALID_ROUTES: NilavuRoute[] = [
  "/",
  "/research",
  "/models",
  "/proofspace",
  "/data",
  "/safety",
  "/notes",
  "/about",
  "/principles",
];

function normalizePath(pathname: string): NilavuRoute {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return VALID_ROUTES.includes(clean as NilavuRoute) ? (clean as NilavuRoute) : "/";
}

export function navigate(to: NilavuRoute) {
  if (typeof window === "undefined") return;
  if (normalizePath(window.location.pathname) !== to) {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

export function useRoute(): NilavuRoute {
  const [route, setRoute] = useState<NilavuRoute>(() =>
    typeof window !== "undefined" ? normalizePath(window.location.pathname) : "/"
  );

  useEffect(() => {
    const onPop = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return route;
}

interface NavLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: NilavuRoute;
}

export function RouteLink({ to, onClick, children, ...rest }: NavLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
