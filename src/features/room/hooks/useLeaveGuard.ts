import { useBlocker } from "@tanstack/react-router";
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
  const blocker = useBlocker({
    shouldBlockFn: ({ next }) => {
      // Removed or closed: there is nothing left to leave
      const error = client.getQueryState(roomKey(code))?.error;
      const gone = error instanceof ApiClientError && [403, 404].includes(error.status);

      return active && !gone && !next.pathname.startsWith(inside);
    },
    enableBeforeUnload: () => active,
    withResolver: true,
  });

  return {
    open: blocker.status === "blocked",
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
        onError: (error) => {
          // Already gone on the server is as good as left
          if (error instanceof ApiClientError && error.status === 404) {
            blocker.proceed?.();
          } else {
            toast.error("Could not leave the room. Please try again");
          }
        },
      });
    },
  };
}
