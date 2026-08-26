import httpClient from '@/features/api/httpClient.ts';
import { ENDPOINTS } from '@/features/api/endpoints.ts';
import {
    LeaderboardGlobalResponse,
    LeaderboardInGroupResponse,
    StudentRankResponse,
} from '@/features/types/leaderboard.type.ts';

const getGlobal = async (page: number, limit: number): Promise<LeaderboardGlobalResponse> => {
    const response = await httpClient.get(ENDPOINTS.LEADERBOARD.GLOBAL, {
        params: { page, limit },
    });
    return response.data;
};

const getByGroup = async (groupId: string): Promise<LeaderboardInGroupResponse> => {
    const response = await httpClient.get(ENDPOINTS.LEADERBOARD.GROUP(groupId));
    return response.data;
};

const getStudentRank = async (studentId: string): Promise<StudentRankResponse> => {
    const response = await httpClient.get(ENDPOINTS.LEADERBOARD.RANK(studentId));
    return response.data;
};

export default {
    getGlobal,
    getByGroup,
    getStudentRank,

    fetch: {
        getGlobal: (page: number, limit: number) => ({
            queryKey: ['leaderboard/global', page, limit],
            queryFn: () => getGlobal(page, limit),
        }),
        getStudentRank: (studentId: string) => ({
            queryKey: ['leaderboard/rank', studentId],
            queryFn: () => getStudentRank(studentId),
        }),
    },

    infinite: {
        getGlobal: (limit: number) => ({
            queryKey: ['leaderboard/global/infinite', limit],
            queryFn: ({ pageParam = 1 }: { pageParam: number }) =>
                getGlobal(pageParam, limit),
            initialPageParam: 1,
            getNextPageParam: (lastPage: LeaderboardGlobalResponse) => {
                const { page, pages } = lastPage.pagination;
                return page < pages ? page + 1 : undefined;
            },
        }),
    },
};
