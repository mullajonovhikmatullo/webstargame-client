import {useNavigate, useParams} from "react-router-dom";
import {QuizDetailView} from "@/features/admin/pages/quizzes/view";

export function QuizDetailPage() {
    const navigate = useNavigate();
    const {quizId} = useParams<{quizId: string}>();

    return (
        <QuizDetailView
            quizId={quizId ?? ''}
            onBack={() => navigate(-1)}
        />
    );
}
