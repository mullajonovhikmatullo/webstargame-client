import {useState} from 'react';
import {Plus, Pencil, Trash2, Image, Eye} from 'lucide-react';
import {PageHeader} from '@/components/common/PageHeader';
import {ConfirmDialog} from '@/components/common/ConfirmDialog';
import {Button} from '@/components/ui/button';
import {toast} from 'sonner';
import {AdminLayout} from "@/features/admin/components/layout/AdminLayout.tsx";
import {useCategoriesAdmin, useCategoryMutation} from "@/features/admin/pages/categories";
import {ToastHelper} from "@/features/api/errorHandler.ts";
import {AxiosError} from "axios";
import {deleteImageFromSupabase} from "@/features/admin/supabase";
import { CardGridSkeleton } from '@/components/common/LoadingSkeletons';

export default function CategoryListView({onRegister, onModify, onQuestions}) {
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const {categories, categoriesAreLoading, refetchCategories} = useCategoriesAdmin();
    const {mutation: {removeCategory}} = useCategoryMutation();

    const handleDelete = async () => {
        const category = categories?.find((c) => c._id === deleteId);
        await removeCategory.mutateAsync(deleteId, {
            onSuccess: async () => {
                if (category?.image) {
                    await deleteImageFromSupabase(category.image).catch(() => null);
                }
                toast.success('Kategoriyani muvaffaqiyatli o\'chirildi');
                await refetchCategories();
                setDeleteId(null);
            },
            onError: (error: AxiosError) => ToastHelper(error)
        });
    };

    return (
        <AdminLayout>
            <PageHeader
                title="Kategoriyalar"
                description="Test kategoriyalarini boshqarish"
                breadcrumbs={[{label: 'Kategoriyalar'}]}
                actions={
                    <Button className='cursor-pointer' onClick={onRegister} asChild>
                        <span>
                            <Plus className="mr-2 h-4 w-4"/>
                            Kategoriya qo'shish
                        </span>
                    </Button>
                }
            />

            {categoriesAreLoading ? (
                <CardGridSkeleton count={10} />
            ) : categories?.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {categories.map((category) => (
                        <div
                            key={category._id}
                            className="rounded-xl border bg-card shadow-sm overflow-hidden flex flex-col"
                        >
                            {/* Image */}
                            <div className="h-52 w-full bg-muted flex items-center justify-center overflow-hidden">
                                {category.image ? (
                                    <img
                                        src={category.image}
                                        alt={category.title}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <Image className="h-10 w-10 text-muted-foreground"/>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-3 flex flex-col gap-1 flex-1">
                                <span className="font-semibold text-sm line-clamp-2">{category.title}</span>
                                <span className="text-xs text-muted-foreground">{category.questionCount ?? 0} ta savol</span>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center border-t px-2 py-1 gap-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    title="Savollarni ko'rish"
                                    onClick={() => onQuestions(category._id)}
                                >
                                    <Eye className="h-4 w-4"/>
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    title="Tahrirlash"
                                    onClick={() => onModify(category._id)}
                                >
                                    <Pencil className="h-4 w-4"/>
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive ml-auto"
                                    title="O'chirish"
                                    onClick={() => setDeleteId(category._id)}
                                >
                                    <Trash2 className="h-4 w-4"/>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground py-16">
                    <span className="text-4xl">📭</span>
                    <span>Kategoriyalar topilmadi. Birinchi kategoriyangizni yarating!</span>
                </div>
            )}

            <ConfirmDialog
                open={!!deleteId}
                onOpenChange={() => setDeleteId(null)}
                title="Kategoriyani o'chirish"
                description="Ushbu kategoriyani o'chirishni xohlaysizmi? Bu amalni qaytarib bo'lmaydi."
                confirmLabel="O'chirish"
                onConfirm={handleDelete}
                variant="destructive"
            />
        </AdminLayout>
    );
}
