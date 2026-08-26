import { useMutation, useQueryClient } from '@tanstack/react-query';
import AuthFlowApi from '@/features/api/auth/AuthFlowApi.ts';
import { UpdateMeRequest } from '@/features/types/auth.type.ts';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

export const useUpdateMe = () => {
    const queryClient = useQueryClient();

    const { mutateAsync, isPending } = useMutation({
        mutationFn: (data: UpdateMeRequest) => AuthFlowApi.updateMe(data),
        onSuccess: async () => {
            await queryClient.refetchQueries({ queryKey: ['auth/cm', 'getMe'] });
            toast.success('Profil muvaffaqiyatli yangilandi');
        },
        onError: (error: AxiosError<{ message: string }>) => {
            toast.error(error.response?.data?.message || 'Xato yuz berdi');
        },
    });

    return { updateMeAsync: mutateAsync, isUpdating: isPending };
};
