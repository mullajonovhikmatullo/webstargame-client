import {useNavigate, useParams} from "react-router-dom";
import {QuizModifyView} from "@/features/admin/pages/quizzes/view";

export function QuizModifyPage() {
    const navigate = useNavigate();
    const {quizId} = useParams<{quizId: string}>();

    const routeToList = () => {
        navigate('/admin/quizzes');
    };

    return (
        <QuizModifyView
            onList={routeToList}
            quizId={quizId ?? ''}
        />
    );
}
