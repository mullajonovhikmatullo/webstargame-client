import {useNavigate, useParams} from "react-router-dom";
import {CategoryModifyView} from "@/features/admin/pages/categories/view";

export const CategoryModifyPage = () => {
//
    const navigate = useNavigate();
    const {categoryId} = useParams<{categoryId: string}>();

    const routeToList = () => {
        navigate('/admin/categories');
    };

    return <CategoryModifyView onList={routeToList} categoryId={categoryId ?? ''} />
}
