import {useNavigate} from "react-router-dom";
import QuizListView from "@/features/admin/pages/quizzes/view/QuizListView.tsx";

export const QuizListPage = () => {
    const navigate = useNavigate();
    const routeToRegister = () => {
        navigate('/admin/quizzes/register');
    };

    const routeToModify = (quizId: string) => {
        navigate(`/admin/quizzes/modify/${quizId}`);
    };

    const routeToDetail = (quizId: string) => {
        navigate(`/admin/quizzes/detail/${quizId}`);
    };

    return <QuizListView onRegister={routeToRegister}
                         onModify={routeToModify}
                         onDetail={routeToDetail}/>
}
