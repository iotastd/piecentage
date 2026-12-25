import type { DefaultProviderProps } from "@types";
import { createContext, useContext, useState } from "react";
import { useLocation } from "react-router";

const Context = createContext<string | null>(null);

export function PreviousRouteProvider({ children }: DefaultProviderProps) {
  const { pathname } = useLocation();
  const [route, setRoute] = useState({ current: pathname, previous: null as string | null });

  if (route.current !== pathname) {
    setRoute({ current: pathname, previous: route.current });
  }

  return <Context.Provider value={route.previous}>{children}</Context.Provider>;
}

export const usePreviousRoute = () => useContext(Context);
