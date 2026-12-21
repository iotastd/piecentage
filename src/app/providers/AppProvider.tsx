import { QueryClientProvider } from "@tanstack/react-query";
import { Outlet } from "react-router";
import { Toaster } from "@components";
import { queryClient } from "@services";
import { AuthProvider } from "@providers";

export function AppProvider(){
    return(
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <Outlet />
            </AuthProvider>
            <Toaster />
        </QueryClientProvider>
    );
}
