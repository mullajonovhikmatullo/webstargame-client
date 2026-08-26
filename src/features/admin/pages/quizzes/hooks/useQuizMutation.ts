import {useMutation} from "@tanstack/react-query";
import {QuizFlowApi} from "@/features/admin";
import {QuizModifyRequest} from "@/features";


export const useQuizMutation = () => {
    return {
        mutation: {
            createQuiz: useMutation({
                mutationFn: QuizFlowApi.createQuiz
            }),
            modifyQuiz: useMutation({
                mutationFn: ({params, id}: {params: QuizModifyRequest, id: string}) => QuizFlowApi.modifyQuiz(params, id)
            }),
            deleteQuiz: useMutation({
                mutationFn: QuizFlowApi.deleteQuiz
            }),
            reorderQuizzes: useMutation({
                mutationFn: QuizFlowApi.reorderQuizzes
            }),
        }
    }
}
