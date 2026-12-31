import { QueryClientProvider } from "@tanstack/react-query";
import { Outlet } from "@tanstack/react-router";

import { ProgressBar, Toast } from "@components";
import { queryClient } from "@services";
import { AuthProvider } from "@providers";

export function AppProvider() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Outlet />
      </AuthProvider>
      <ProgressBar />
      <Toast />
    </QueryClientProvider>
  );
}
