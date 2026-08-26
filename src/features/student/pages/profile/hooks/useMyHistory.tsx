import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QuizSeekApiStd } from '@/features/student/api';
import { QuizHistoryResponse } from '@/features/types/quiz.type.ts';

export const useMyHistory = (limit = 10) => {
  const [page, setPage] = useState(1);

  const { queryKey, queryFn } = QuizSeekApiStd.fetch.getMyHistory(page, limit);

  const { data, isLoading, isFetching } = useQuery<QuizHistoryResponse>({
    queryKey,
    queryFn,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    // History can be removed by the retention policy while the user is away.
    // Always refresh when the profile screen is opened.
    refetchOnMount: 'always',
    staleTime: 0,
  });

  return {
    history: data?.history ?? [],
    total: data?.total ?? 0,
    totalPages: data?.totalPages ?? 0,
    page,
    setPage,
    isLoading: isLoading || isFetching,
  };
};
