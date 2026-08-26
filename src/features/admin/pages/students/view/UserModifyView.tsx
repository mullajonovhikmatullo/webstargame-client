import {useEffect} from 'react';
import {PageHeader} from '@/components/common/PageHeader';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Card, CardContent} from '@/components/ui/card';
import {toast} from 'sonner';
import {AdminLayout} from "@/features/admin/components/layout/AdminLayout.tsx";
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {useUserAdmin, useUserMutation} from "@/features/admin/pages/students";
import {ToastHelper} from "@/features/api/errorHandler.ts";
import {AxiosError} from "axios";
import {UserModifyRequest} from "@/features";
import { FormSkeleton } from '@/components/common/LoadingSkeletons';

interface UserModifyViewProps {
    onList: () => void;
    userId: string;
}

const schema = yup.object().shape({
    email: yup
        .string()
        .email('To\'g\'ri email formatini kiriting')
        .required(),
    fullName: yup
        .string()
        .min(3, 'To\'liq ism kamida 3 ta belgidan iborat bo\'lishi kerak')
        .required(),
    password: yup
        .string()
        .min(6, 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak')
        .optional(),
});

export function UserModifyView({onList, userId}: UserModifyViewProps) {
    //
    const {user, userIsLoading} = useUserAdmin(userId);
    const {mutation: {modifyUser}} = useUserMutation();

    const {
        register,
        handleSubmit,
        reset,
        control,
        setValue,
        formState: {errors, isSubmitting}
    } = useForm<UserModifyRequest>({
        resolver: yupResolver(schema),
        defaultValues: {
            email: '',
            fullName: '',
            isActive: true
        }
    });

    // Reset form when user data is loaded
    useEffect(() => {
        if (user) {
            reset({
                email: user.email || '',
                fullName: user.fullName || '',
            });
        }
    }, [user, reset]);

    const onSubmit = async (data: UserModifyRequest) => {
        // Remove password if empty
        const submitData = {...data};
        if (!submitData.password) {
            delete submitData.password;
        }

        await modifyUser.mutateAsync(
            {params: submitData, id: userId},
            {
                onSuccess: () => {
                    toast.success('O\'quvchi muvaffaqiyatli yangilandi');
                    onList();
                },
                onError: (error: AxiosError) => ToastHelper(error)
            }
        );
    };

    if (userIsLoading) {
        return (
            <AdminLayout>
                <PageHeader title="O'quvchini tahrirlash" description="O'quvchi ma'lumotlari yuklanmoqda..." />
                <FormSkeleton fields={3} />
            </AdminLayout>
        );
    }

    if (!user) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center min-h-[400px]">
                    <p className="text-muted-foreground">O\'quvchi topilmadi</p>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <PageHeader
                title="O'quvchini tahrirlash"
                description="O'quvchi ma'lumotlarini yangilash"
            />

            <Card className="max-w-2xl shadow-card">
                <CardContent className="pt-6">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                {...register('email')}
                                placeholder="Email manzilini kiriting"
                                className={errors.email ? 'border-destructive' : ''}
                            />
                            {errors.email && (
                                <p className="text-sm text-destructive">{errors.email.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="fullName">To'liq ism</Label>
                            <Input
                                id="fullName"
                                {...register('fullName')}
                                placeholder="To'liq ismni kiriting"
                                className={errors.fullName ? 'border-destructive' : ''}
                            />
                            {errors.fullName && (
                                <p className="text-sm text-destructive">{errors.fullName.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Yangi parol <span className="text-muted-foreground text-xs">(ixtiyoriy)</span></Label>
                            <Input
                                id="password"
                                type="password"
                                {...register('password')}
                                placeholder="Parolni o'zgartirish uchun kiriting"
                                className={errors.password ? 'border-destructive' : ''}
                            />
                            {errors.password && (
                                <p className="text-sm text-destructive">{errors.password.message}</p>
                            )}
                        </div>

                        <div className="flex gap-3 pt-4">
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Yuklanmoqda...' : 'O\'quvchini yangilash'}
                            </Button>
                            <Button type="button" variant="outline" onClick={onList} disabled={isSubmitting}>
                                Bekor qilish
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
