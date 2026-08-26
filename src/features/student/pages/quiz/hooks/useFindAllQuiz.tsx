import {useQuery} from "@tanstack/react-query";
import {StudentQuiz} from "@/features/types/quiz.type.ts";
import { QuizSeekApiStd } from '@/features/student/api';

export const useFindAllQuiz = () => {
  const {queryKey, queryFn} = QuizSeekApiStd.fetch.getAllQuizzes();

  const {data, isLoading, isFetching, refetch} = useQuery<StudentQuiz[]>({queryKey, queryFn});

  return {
    quizzes: data ?? [],
    refetchQuizzes: refetch,
    quizzesAreLoading: isLoading || isFetching
  }
}
