import { useQuery } from '@tanstack/react-query';
import LeaderboardSeekApi from '@/features/api/leaderboard/LeaderboardSeekApi.ts';
import { StudentRankResponse } from '@/features/types/leaderboard.type.ts';
import { useAuthContext } from '@/app/providers/AuthProvider.tsx';

export const useMyRank = () => {
    const { currentUser } = useAuthContext();
    const studentId = currentUser?._id ?? '';

    const { queryKey, queryFn } = LeaderboardSeekApi.fetch.getStudentRank(studentId);

    const { data, isLoading, isFetching } = useQuery<StudentRankResponse>({
        queryKey,
        queryFn,
        enabled: !!studentId,
    });

    return {
        rank: data?.rankings?.global?.rank,
        total: data?.rankings?.global?.total,
        percentile: data?.rankings?.global?.percentile,
        isLoading: isLoading || isFetching,
    };
};
