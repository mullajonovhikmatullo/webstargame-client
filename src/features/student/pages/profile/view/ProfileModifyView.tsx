import {useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import {Card, CardContent, CardHeader, CardTitle} from "@/features/student/components/ui/card.tsx";
import {Button} from "@/features/student/components/ui/button.tsx";
import {Input} from "@/features/student/components/ui/input.tsx";
import {Label} from "@/features/student/components/ui/label.tsx";
import {ArrowLeft, Loader2, User, Lock} from "lucide-react";
import {useAuthContext} from "@/app/providers/AuthProvider.tsx";
import {useUpdateMe} from "@/features/student/pages/profile/hooks/useUpdateMe.tsx";

const schema = yup.object({
    fullName: yup.string().min(2, "Ism kamida 2 ta harf").optional(),
    password: yup.string().min(6, "Parol kamida 6 ta belgi").optional().transform((v) => v === '' ? undefined : v),
    confirmPassword: yup.string()
        .optional()
        .transform((v) => v === '' ? undefined : v)
        .test('match', 'Parollar mos emas', function (value) {
            const {password} = this.parent;
            if (!password && !value) return true;
            return password === value;
        }),
});

type FormValues = yup.InferType<typeof schema>;

export const ProfileModifyView = () => {
    const navigate = useNavigate();
    const {currentUser} = useAuthContext();
    const {updateMeAsync, isUpdating} = useUpdateMe();

    const {register, handleSubmit, formState: {errors}} = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            fullName: currentUser?.fullName ?? '',
            password: '',
            confirmPassword: '',
        },
    });

    const onSubmit = async (values: FormValues) => {
        const payload: { fullName?: string; password?: string } = {};
        if (values.fullName && values.fullName !== currentUser?.fullName) {
            payload.fullName = values.fullName;
        }
        if (values.password) {
            payload.password = values.password;
        }
        if (Object.keys(payload).length === 0) return;

        try {
            await updateMeAsync(payload);
            navigate('/student/profile');
        } catch {
            // error handled in hook
        }
    };

    return (
        <div className="max-w-lg mx-auto space-y-6">
            <div className="flex items-center gap-3">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => navigate('/student/profile')}
                >
                    <ArrowLeft className="h-5 w-5"/>
                </Button>
                <h1 className="text-2xl font-bold">Profilni tahrirlash</h1>
            </div>

            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <div className="h-10 w-10 rounded-full bg-gradient-gold flex items-center justify-center">
                            <span className="font-bold text-gold-foreground">
                                {currentUser?.fullName?.charAt(0)?.toUpperCase() ?? 'U'}
                            </span>
                        </div>
                        {currentUser?.fullName}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Full Name */}
                        <div className="space-y-2">
                            <Label htmlFor="fullName" className="flex items-center gap-2">
                                <User className="h-4 w-4"/>
                                To'liq ism
                            </Label>
                            <Input
                                id="fullName"
                                placeholder="Ism familiya"
                                {...register('fullName')}
                            />
                            {errors.fullName && (
                                <p className="text-xs text-destructive">{errors.fullName.message}</p>
                            )}
                        </div>

                        <div className="border-t border-border pt-4 space-y-4">
                            <p className="text-sm text-muted-foreground flex items-center gap-2">
                                <Lock className="h-4 w-4"/>
                                Parolni o'zgartirish (ixtiyoriy)
                            </p>

                            {/* New Password */}
                            <div className="space-y-2">
                                <Label htmlFor="password">Yangi parol</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Kamida 6 ta belgi"
                                    {...register('password')}
                                />
                                {errors.password && (
                                    <p className="text-xs text-destructive">{errors.password.message}</p>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Parolni tasdiqlang</Label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Parolni qayta kiriting"
                                    {...register('confirmPassword')}
                                />
                                {errors.confirmPassword && (
                                    <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1"
                                onClick={() => navigate('/student/profile')}
                            >
                                Bekor qilish
                            </Button>
                            <Button
                                type="submit"
                                variant="game"
                                className="flex-1"
                                disabled={isUpdating}
                            >
                                {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                                Saqlash
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};
