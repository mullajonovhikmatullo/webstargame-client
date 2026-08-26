import {RouterProvider} from "react-router-dom";
import {AuthProvider} from "./providers/AuthProvider";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {Toaster} from "sonner";
import {TooltipProvider} from "@radix-ui/react-tooltip";
import {browserRouter} from "@/app/router";
import React, {useMemo} from "react";

type AppErrorBoundaryState = { hasError: boolean };

class AppErrorBoundary extends React.Component<React.PropsWithChildren, AppErrorBoundaryState> {
    state: AppErrorBoundaryState = {hasError: false};

    static getDerivedStateFromError(): AppErrorBoundaryState {
        return {hasError: true};
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-background p-6 flex items-center justify-center">
                    <div className="w-full max-w-lg rounded-2xl border bg-card p-6 text-center shadow-lg">
                        <h1 className="text-xl font-semibold">Sahifani yuklashda xatolik yuz berdi</h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Iltimos, sahifani qayta yuklang. Muammo davom etsa, backend server ishlayotganini tekshiring.
                        </p>
                        <button
                            type="button"
                            className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                            onClick={() => window.location.reload()}
                        >
                            Qayta yuklash
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            staleTime: 30 * 1000,
        },
    },
});

export const App = () => {
    const router = useMemo(() => browserRouter, []);
    return (
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <AuthProvider>
                    <Toaster position="top-right" richColors />
                    <AppErrorBoundary>
                        <RouterProvider router={router}/>
                    </AppErrorBoundary>
                </AuthProvider>
            </TooltipProvider>
        </QueryClientProvider>
    );
};















