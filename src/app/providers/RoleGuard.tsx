import {Navigate} from "react-router-dom";
import {useAuthContext} from "@/app/providers/AuthProvider.tsx";
import {Skeleton} from "@/components/ui/skeleton";

interface Props {
    allow: Array<"admin" | "teacher" | "student">;
    children: React.ReactNode;
}

export const RoleGuard: React.FC<Props> = ({allow, children}) => {
    const {currentUser, isAuthenticated, isAuthLoading: currentUserIsLoading} = useAuthContext();

    // Show loading state while checking authentication
    if (currentUserIsLoading) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="mx-auto max-w-6xl space-y-8">
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-10 w-40" />
                        <Skeleton className="h-10 w-28 rounded-full" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {Array.from({length: 4}).map((_, index) => (
                            <Skeleton key={index} className="h-32 rounded-xl" />
                        ))}
                    </div>
                    <Skeleton className="h-72 w-full rounded-xl" />
                    <p className="text-center text-sm text-muted-foreground">Ma'lumotlar yuklanmoqda...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace/>;
    }

    if (!currentUser || !allow.includes(currentUser.role)) {
        return <Navigate to="/" replace/>;
    }

    return <>{children}</>;
};
