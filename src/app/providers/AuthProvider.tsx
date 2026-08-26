import React, {createContext, useContext, useEffect, useState} from "react";
import {useMe} from "@/features/student/hooks";
import {AUTH_TOKEN_CHANGED_EVENT} from "@/shared/hooks/useMe";
import {useQueryClient} from "@tanstack/react-query";

interface AuthContextType {
    isAuthenticated: boolean;
    isAuthLoading: boolean;
    login: (token: string) => void;
    logout: () => void;
    currentUser;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
    //
    const queryClient = useQueryClient();
    const {currentUser, currentUserIsLoading, error} = useMe();

    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        // Initialize based on token presence to prevent redirects on page refresh
        return !!localStorage.getItem('token');
    });

    const login = (token: string) => {
        queryClient.removeQueries({queryKey: ['auth/cm', 'getMe']});
        queryClient.removeQueries({queryKey: ['student/dashboard']});
        localStorage.setItem("token", token);
        setIsAuthenticated(true);
        window.dispatchEvent(new Event(AUTH_TOKEN_CHANGED_EVENT));
    };

    const logout = () => {
        localStorage.removeItem("token");
        setIsAuthenticated(false);
        window.dispatchEvent(new Event(AUTH_TOKEN_CHANGED_EVENT));
        window.location.href = '/';
    };

    useEffect(() => {
        if (currentUser) {
            setIsAuthenticated(true);
        } else if (error) {
            // If there's an error (e.g., 401 Unauthorized), clear auth state
            setIsAuthenticated(false);
            localStorage.removeItem('token');
            window.dispatchEvent(new Event(AUTH_TOKEN_CHANGED_EVENT));
        } else if (!currentUserIsLoading) {
            // Only set to false if we're done loading and there's no user
            const hasToken = !!localStorage.getItem('token');
            setIsAuthenticated(hasToken);
        }
    }, [currentUser, currentUserIsLoading, error]);

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                isAuthLoading: currentUserIsLoading,
                login,
                logout,
                currentUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
};
