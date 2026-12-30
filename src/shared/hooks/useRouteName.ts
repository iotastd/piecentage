import { useLocation } from "@tanstack/react-router";

export function useRouteName() {
  const { pathname } = useLocation();

  return (
    pathname
      .split("/")
      .filter(Boolean)
      .at(-1)
      ?.replace(/^\w/, (char) => char.toUpperCase()) ?? "Home"
  );
}
