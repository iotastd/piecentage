import { useEffect } from "react";
import { useBlocker } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { ApiClientError } from "@services";
import { toast } from "@components";
import { useLeaveRoom } from "./useRoomActions";
import { roomKey } from "./useRoomState";

// While you are in a live room (waiting or playing), anything that would take you away from it asks first:
// the back button, links, the browser's back button, and closing the tab.
export function useLeaveGuard(code: string, active: boolean) {
  const leave = useLeaveRoom();
  const inside = `/room/${code}`;

  const client = useQueryClient();
  const blocker = useBlocker(({ nextLocation }) => {
    // Removed or closed: there is nothing left to leave
    const error = client.getQueryState(roomKey(code))?.error;
    const gone = error instanceof ApiClientError && [403, 404].includes(error.status);

    return active && !gone && !nextLocation.pathname.startsWith(inside);
  });

  useEffect(() => {
    if (!active) {
      return;
    }

    const warn = (event: BeforeUnloadEvent) => event.preventDefault();

    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [active]);

  return {
    open: blocker.state === "blocked",
    pending: leave.isPending,
    cancel: () => blocker.reset?.(),
    confirm: () => {
      leave.mutate(code, {
        onSuccess: () => {
          blocker.proceed?.();
          // After the room's screens are gone, or they would ask for it again
          setTimeout(() => client.removeQueries({ queryKey: roomKey(code) }));
        },
        // Still a member on the server, so stay rather than pretend
        onError: () => toast.error("Could not leave the room. Please try again"),
      });
    },
  };
}
