import { useInfiniteQuery } from "@tanstack/react-query";
import { roomApi } from "../api";

const PAGE = 8;

// Public rooms a few at a time. Another page is only fetched when the person scrolls near the end of the list.
export function usePublicRooms(){
    return useInfiniteQuery({
        queryKey: ["rooms", "public"],
        queryFn: ({ pageParam }) => roomApi.list(pageParam, PAGE),
        initialPageParam: null as string | null,
        getNextPageParam: last => last.nextCursor,
        staleTime: 10_000,
        refetchInterval: 20_000,
    });
}
