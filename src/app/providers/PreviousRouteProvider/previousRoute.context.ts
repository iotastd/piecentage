import { createContext, useContext } from "react";

export const PreviousRouteContext = createContext<string | null>(null);

export const usePreviousRoute = () => useContext(PreviousRouteContext);
