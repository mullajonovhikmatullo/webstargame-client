import { ENDPOINTS, httpClient } from '@/features';

const resetStudentStats = async (id: string): Promise<void> => {
    await httpClient.delete(ENDPOINTS.ADMIN.RESET_STUDENT(id));
};

const resetAllStudentsStats = async (): Promise<void> => {
    await httpClient.delete(ENDPOINTS.ADMIN.RESET_ALL_STUDENTS);
};

export default {
    resetStudentStats,
    resetAllStudentsStats,
};
