import { ENDPOINTS, httpClient } from '@/features';
import { AdminDashboardStats } from '@/features/types/admin.type.ts';

const getDashboardStats = async (): Promise<AdminDashboardStats> => {
    const response = await httpClient.get(ENDPOINTS.ADMIN.DASHBOARD);
    return response.data.data;
};

export default {
    getDashboardStats,

    fetch: {
        getDashboardStats: () => ({
            queryKey: ['admin/dashboard'],
            queryFn: getDashboardStats,
        }),
    },
};
