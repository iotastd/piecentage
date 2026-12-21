import { useEffect, useRef } from "react";

// Calls `onVisible` whenever the returned element scrolls into view. Used to load the next page of a long list.
export function useOnVisible<T extends Element>(onVisible: () => void, enabled = true){
    const ref = useRef<T | null>(null);
    const callback = useRef(onVisible);

    useEffect(() => {
        callback.current = onVisible;
    }, [onVisible]);

    useEffect(() => {
        const element = ref.current;

        if(!enabled || !element || typeof IntersectionObserver === "undefined"){
            return;
        }

        const observer = new IntersectionObserver(entries => {
            if(entries.some(entry => entry.isIntersecting)){
                callback.current();
            }
        }, { rootMargin: "200px" });

        observer.observe(element);
        return () => observer.disconnect();
    }, [enabled]);

    return ref;
}
