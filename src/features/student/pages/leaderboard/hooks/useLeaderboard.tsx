import { useInfiniteQuery } from '@tanstack/react-query';
import { useCallback, useRef } from 'react';
import LeaderboardSeekApi from '@/features/api/leaderboard/LeaderboardSeekApi.ts';
import { Leaderboard } from '@/features/types/leaderboard.type.ts';

const LIMIT = 20;

export const useLeaderboard = () => {
    const { queryKey, queryFn, initialPageParam, getNextPageParam } =
        LeaderboardSeekApi.infinite.getGlobal(LIMIT);

    const { data, isLoading, isFetchingNextPage, fetchNextPage, hasNextPage } =
        useInfiniteQuery({ queryKey, queryFn, initialPageParam, getNextPageParam });

    const allEntries: Leaderboard[] = data?.pages.flatMap((p) => p.leaderboard) ?? [];

    // IntersectionObserver ref for scroll-based pagination
    const observerRef = useRef<IntersectionObserver | null>(null);
    const bottomRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (isFetchingNextPage) return;
            if (observerRef.current) observerRef.current.disconnect();
            if (!node) return;
            observerRef.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && hasNextPage) {
                    fetchNextPage();
                }
            });
            observerRef.current.observe(node);
        },
        [isFetchingNextPage, hasNextPage, fetchNextPage]
    );

    return {
        entries: allEntries,
        isLoading,
        isFetchingNextPage,
        hasNextPage,
        bottomRef,
        top3: allEntries.slice(0, 3),
    };
};
