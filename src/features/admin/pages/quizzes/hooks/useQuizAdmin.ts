import {QuizSeekApi} from "@/features/admin";
import {useQuery} from "@tanstack/react-query";
import { Quiz, QuizDetail } from '@/features';


export const useQuizAdmin = (id: string) => {
//
    const {queryKey, queryFn} = QuizSeekApi.fetch.getQuizById(id);

    const {data, isLoading, isFetching, refetch} = useQuery<QuizDetail>({queryKey, queryFn});

    return {
        quiz: data,
        refetchQuiz: refetch,
        quizIsLoading: isLoading || isFetching
    }
}
