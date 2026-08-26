import {Navigate} from 'react-router-dom';
import {useAuthContext} from '@/app/providers/AuthProvider.tsx';

export const IndexPage = () => {
    const {isAuthenticated} = useAuthContext();

    if (isAuthenticated) {
        return <Navigate to="/student" replace />;
    }

    return <Navigate to="/" replace />;
};
