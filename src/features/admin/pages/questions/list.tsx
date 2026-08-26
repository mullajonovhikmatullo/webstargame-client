import {useLocation, useNavigate, useParams} from "react-router-dom";
import QuestionListView from "@/features/admin/pages/questions/view/QuestionListView.tsx";

export const QuestionListPage = () => {
    //
    const navigate = useNavigate();
    const {state} = useLocation();
    const {categoryId: categoryIdParam} = useParams<{categoryId: string}>();
    const categoryId = categoryIdParam ?? state?.categoryId;

    const routeToRegister = () => {
        navigate(`/admin/categories/questions/${categoryId}/register`, {state: {categoryId}});
    };

    const routeToModify = (questionId: string) => {
        navigate(`/admin/categories/questions/${categoryId}/modify/${questionId}`, {state: {categoryId, questionId}});
    };

    return <QuestionListView
        categoryId={categoryId}
        onRegister={routeToRegister}
        onModify={routeToModify}/>
}
