import {useNavigate, useParams} from "react-router-dom";
import {TeacherModifyView} from "@/features/admin/pages/teachers/view";

export function TeacherModifyPage() {
    const navigate = useNavigate();
    const {teacherId} = useParams<{teacherId: string}>();

    const routeToList = () => {
        navigate('/admin/teachers');
    };

    return (
        <TeacherModifyView
            onList={routeToList}
            teacherId={teacherId ?? ''}
        />
    );
}
