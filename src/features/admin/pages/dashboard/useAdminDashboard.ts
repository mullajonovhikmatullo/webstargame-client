import { useQuery } from '@tanstack/react-query';
import { AdminSeekApi } from '@/features/admin/api';
import { AdminDashboardStats } from '@/features/types/admin.type.ts';

export const useAdminDashboard = () => {
    const { queryKey, queryFn } = AdminSeekApi.fetch.getDashboardStats();

    const { data, isLoading } = useQuery<AdminDashboardStats>({ queryKey, queryFn });

    return {
        stats: data ?? null,
        statsAreLoading: isLoading,
    };
};
