import {AuthSeekApi} from "@/features/api";
import {useQuery} from "@tanstack/react-query";
import {useEffect, useState} from "react";

export const AUTH_TOKEN_CHANGED_EVENT = 'webstar-auth-token-changed';

const hasStoredToken = () => {
    if (typeof window === 'undefined') return false;
    return Boolean(window.localStorage.getItem('token'));
};

export const useMe = () => {
    const {queryKey, queryFn} = AuthSeekApi.fetch.getMe();

    const [hasToken, setHasToken] = useState(hasStoredToken);

    useEffect(() => {
        const checkToken = () => {
            const nextHasToken = hasStoredToken();
            setHasToken((previous) => previous === nextHasToken ? previous : nextHasToken);
        };

        window.addEventListener('storage', checkToken);
        window.addEventListener(AUTH_TOKEN_CHANGED_EVENT, checkToken);

        return () => {
            window.removeEventListener('storage', checkToken);
            window.removeEventListener(AUTH_TOKEN_CHANGED_EVENT, checkToken);
        };
    }, []);

    const {data, isLoading, refetch, error} = useQuery({
        queryKey,
        queryFn,
        enabled: hasToken, // Only run query if token exists
        retry: false, // Don't retry if request fails
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        refetchOnMount: false,
        staleTime: 5 * 60 * 1000,
    });

    return {
        currentUser: error ? undefined : data,
        currentUserIsLoading: isLoading || (hasToken && !data && !error), // Only block routing during the initial auth check
        refetch,
        error
    }
}
