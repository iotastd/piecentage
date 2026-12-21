import { useEffect } from "react";
import { useBlocker } from "react-router";
import { toast } from "@components";
import { useLeaveRoom } from "./useRoomActions";

// While you are in a live room (waiting or playing), anything that would take you away from it asks first:
// the back button, links, the browser's back button, and closing the tab.
export function useLeaveGuard(code: string, active: boolean){
    const leave = useLeaveRoom();
    const inside = `/room/${code}`;

    const blocker = useBlocker(({ nextLocation }) => active && !nextLocation.pathname.startsWith(inside));

    useEffect(() => {
        if(!active){
            return;
        }

        const warn = (event: BeforeUnloadEvent) => event.preventDefault();

        window.addEventListener("beforeunload", warn);
        return () => window.removeEventListener("beforeunload", warn);
    }, [active]);

    return{
        open: blocker.state === "blocked",
        pending: leave.isPending,
        cancel: () => blocker.reset?.(),
        confirm: () => {
            leave.mutate(code, {
                onError: () => toast.error("Could not leave cleanly"),
                onSettled: () => blocker.proceed?.(),
            });
        },
    };
}
