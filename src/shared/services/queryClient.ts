import { QueryClient } from "@tanstack/react-query";
import { ApiClientError } from "./api.service";

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            // Errors the player has to fix (bad request, not allowed, not found) are never retried
            retry: (count, error) => !(error instanceof ApiClientError && error.status < 500) && count < 2,
        },
    },
});
