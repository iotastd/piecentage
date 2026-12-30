import { useEffect } from "react";
export type Title = string;
export function useTitle(title: Title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
