import {ENDPOINTS, httpClient} from "@/features";
import {StartQuizResponse, SubmitQuizRequest, SubmitQuizResult, QuizHistoryResponse, DashboardStats} from "@/features/types/quiz.type.ts";

const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await httpClient.get(ENDPOINTS.STUDENT_QUIZZES.DASHBOARD);
  return response.data.data;
}

const getAllQuizzes = async () => {
  const response = await httpClient.get(ENDPOINTS.STUDENT_QUIZZES.LIST);
  return response.data.data;
}

const getQuizById = async (id: string) => {
  const response = await httpClient.get(ENDPOINTS.QUIZZES.DETAIL(id));
  return response.data.data;
}

const startQuiz = async (id: string): Promise<StartQuizResponse> => {
  const response = await httpClient.post(ENDPOINTS.STUDENT_QUIZZES.START(id));
  return response.data.data;
}

const submitQuiz = async (id: string, body: SubmitQuizRequest): Promise<SubmitQuizResult> => {
  const response = await httpClient.post(ENDPOINTS.STUDENT_QUIZZES.SUBMIT(id), body);
  return response.data.data;
}

const getMyHistory = async (page: number, limit: number): Promise<QuizHistoryResponse> => {
  const response = await httpClient.get(ENDPOINTS.STUDENT_QUIZZES.HISTORY, { params: { page, limit } });
  return response.data.data;
}

export default {
  getDashboardStats,
  getAllQuizzes,
  getQuizById,
  startQuiz,
  submitQuiz,
  getMyHistory,

  fetch: {
    getDashboardStats: () => ({
      queryKey: ['student/dashboard'],
      queryFn: getDashboardStats,
    }),
    getAllQuizzes: () => ({
      queryKey: ['student/quizzes', 'getAllQuizzes'],
      queryFn: async () => {
        const result = await getAllQuizzes();
        return result;
      },
    }),
    getQuizById: (id: string) => ({
      queryKey: ['quizzes/cm', 'getQuizById', id],
      queryFn: async () => {
        const result = await getQuizById(id);
        return result;
      }
    }),
    getMyHistory: (page: number, limit: number) => ({
      queryKey: ['student/history', page, limit],
      queryFn: async () => getMyHistory(page, limit),
    }),
  },
};
