import type { DefaultProviderProps } from "@types";
import { useState } from "react";
import { useLocation } from "react-router";
import { PreviousRouteContext } from "./previousRoute.context";

export function PreviousRouteProvider({ children }: DefaultProviderProps) {
  const { pathname } = useLocation();
  const [route, setRoute] = useState({ current: pathname, previous: null as string | null });

  if (route.current !== pathname) {
    setRoute({ current: pathname, previous: route.current });
  }

  return (
    <PreviousRouteContext.Provider value={route.previous}>{children}</PreviousRouteContext.Provider>
  );
}
