import {useLocation, useNavigate, useParams} from "react-router-dom";
import {QuestionRegisterView} from "@/features/admin/pages/questions/view";

export function QuestionRegisterPage() {
    const navigate = useNavigate();
    const {state} = useLocation();
    const {categoryId: categoryIdParam} = useParams<{categoryId: string}>();

    const routeToList = () => {
        navigate(-1);
    };

    return (
        <QuestionRegisterView
            onBack={routeToList}
            categoryId={categoryIdParam ?? state?.categoryId}
        />
    );
}
