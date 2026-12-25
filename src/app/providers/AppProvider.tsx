import { QueryClientProvider } from "@tanstack/react-query";
import { Outlet } from "react-router";
import { Toaster } from "@components";
import { queryClient } from "@services";
import { AuthProvider } from "@providers";
import { PreviousRouteProvider } from "./PreviousRouteProvider/PreviousRouteProvider";

export function AppProvider() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <PreviousRouteProvider>
          <Outlet />
        </PreviousRouteProvider>
      </AuthProvider>
      <Toaster />
    </QueryClientProvider>
  );
}
