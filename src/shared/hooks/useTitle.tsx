import { useEffect, type DependencyList } from "react";
export type Title = string;
export function useTitle(title: Title, dependency: DependencyList = []){
    useEffect(() => {
        document.title = title;
    }, dependency);
}