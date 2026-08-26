import { Navigate } from "react-router-dom";
import { useAuthContext } from "@/app/providers/AuthProvider.tsx";
import { Role } from "@/features/api";
import { Skeleton } from "@/components/ui/skeleton";

interface PublicRouteProps {
    children: React.ReactNode;
}

export const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
    const { isAuthenticated, currentUser, isAuthLoading: currentUserIsLoading } = useAuthContext();

    // Show loading state while checking authentication
    if (currentUserIsLoading) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center space-y-6">
                    <Skeleton className="mx-auto h-16 w-16 rounded-2xl" />
                    <Skeleton className="mx-auto h-8 w-56" />
                    <Skeleton className="h-12 w-full rounded-xl" />
                    <Skeleton className="h-12 w-full rounded-xl" />
                    <p className="text-center text-sm text-muted-foreground">Ma'lumotlar yuklanmoqda...</p>
                </div>
            </div>
        );
    }

    // If authenticated, redirect based on role
    if (isAuthenticated && currentUser) {
        switch (currentUser.role) {
            case Role.ADMIN:
                return <Navigate to="/admin" replace />;
            case Role.TEACHER:
                return <Navigate to="/teacher" replace />;
            case Role.STUDENT:
                return <Navigate to="/student" replace />;
            default:
                return <Navigate to="/student" replace />;
        }
    }

    // Allow unauthenticated users to view public pages
    return <>{children}</>;
};
