import { useQuery } from '@tanstack/react-query';
import { QuizSeekApiStd } from '@/features/student/api';
import { DashboardStats } from '@/features/types/quiz.type.ts';

export const useDashboardStats = () => {
    const { queryKey, queryFn } = QuizSeekApiStd.fetch.getDashboardStats();

    const { data, isLoading, isFetching } = useQuery<DashboardStats>({
        queryKey,
        queryFn,
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        refetchOnMount: false,
        staleTime: 30 * 1000,
    });

    return {
        stats: data ?? null,
        statsAreLoading: isLoading || isFetching,
    };
};
