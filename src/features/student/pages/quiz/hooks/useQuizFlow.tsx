import { useMutation } from '@tanstack/react-query';
import { QuizSeekApiStd } from '@/features/student/api';
import { SubmitQuizRequest, SubmitQuizResult, StartQuizResponse } from '@/features/types/quiz.type.ts';

export const useQuizFlow = (id: string) => {
  const startMutation = useMutation<StartQuizResponse, Error>({
    mutationFn: () => QuizSeekApiStd.startQuiz(id),
  });

  const submitMutation = useMutation<SubmitQuizResult, Error, SubmitQuizRequest>({
    mutationFn: (body: SubmitQuizRequest) => QuizSeekApiStd.submitQuiz(id, body),
  });

  return {
    startQuiz: startMutation.mutate,
    startQuizAsync: startMutation.mutateAsync,
    submitQuiz: submitMutation.mutate,
    submitQuizAsync: submitMutation.mutateAsync,
    isStarting: startMutation.isPending,
    isSubmitting: submitMutation.isPending,
    startData: startMutation.data,
    submitResult: submitMutation.data,
  };
};
