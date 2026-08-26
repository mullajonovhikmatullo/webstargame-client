import {useNavigate, useParams} from "react-router-dom";
import {GroupModifyView} from "@/features/admin/pages/groups/view";

export function GroupModifyPage() {
    const navigate = useNavigate();
    const {groupId} = useParams<{groupId: string}>();

    const routeToList = () => {
        navigate('/admin/groups');
    };

    return (
        <GroupModifyView
            onList={routeToList}
            groupId={groupId ?? ''}
        />
    );
}
