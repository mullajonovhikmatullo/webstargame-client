import {useNavigate, useParams} from "react-router-dom";
import {UserModifyView} from "@/features/admin/pages/students/view";

export function UserModifyPage() {
    const navigate = useNavigate();
    const {userId} = useParams<{userId: string}>();

    const routeToList = () => {
        navigate('/admin/users');
    };

    return (
        <UserModifyView
            onList={routeToList}
            userId={userId ?? ''}
        />
    );
}
