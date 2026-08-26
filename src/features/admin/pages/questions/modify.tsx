import {useLocation, useNavigate, useParams} from "react-router-dom";
import {QuestionModifyView} from "@/features/admin/pages/questions/view";

export function QuestionModifyPage() {
    const navigate = useNavigate();
    const {state} = useLocation();
    const {questionId: questionIdParam} = useParams<{questionId: string}>();

    const routeToList = () => {
        navigate(-1);
    };

    return (
        <QuestionModifyView
            onList={routeToList}
            questionId={questionIdParam ?? state?.questionId ?? ''}
        />
    );
}
