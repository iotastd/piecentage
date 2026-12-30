import type { QueryClient } from "@tanstack/react-query";

// Forgets everything belonging to the previous person and loads whoever is signed in now.
// The "me" query is reset rather than removed so the screens watching it are told.
export function resetSession(client: QueryClient) {
  client.removeQueries({ predicate: (query) => query.queryKey[0] !== "me" });
  return client.resetQueries({ queryKey: ["me"] });
}
