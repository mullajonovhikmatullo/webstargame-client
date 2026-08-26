import { useQuery } from '@tanstack/react-query';
import { QuizDetail } from '@/features';
import { QuizSeekApiStd } from '@/features/student/api';


export const useFindQuiz = ({ id }: { id: string }) => {
  const { queryKey, queryFn } = QuizSeekApiStd.fetch.getQuizById(id);

  const { data, isLoading, isFetching, refetch } = useQuery<QuizDetail>({ queryKey, queryFn });

  return {
    quiz: data?.quiz,
    questions: data?.questions,
    refetchQuiz: refetch,
    quizIsLoading: isLoading || isFetching,
  };
};
