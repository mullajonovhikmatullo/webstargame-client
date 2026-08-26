import { useEffect, useRef, useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Image } from 'lucide-react';
import { AdminLayout } from "@/features/admin/components/layout/AdminLayout.tsx";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useCategoryAdmin, useCategoryMutation } from "@/features/admin/pages/categories";
import { ToastHelper } from "@/features/api/errorHandler.ts";
import { AxiosError } from "axios";
import { CategoryModifyRequest } from "@/features";
import { deleteImageFromSupabase, uploadImageToSupabase } from '@/features/admin/supabase';
import { FormSkeleton } from '@/components/common/LoadingSkeletons';

interface CategoryModifyViewProps {
  onList: () => void;
  categoryId: string;
}

const schema = yup.object().shape({
  title: yup
    .string()
    .required('Nomi kiritilishi shart')
    .min(3, 'Nomi kamida 3 ta belgidan iborat bo\'lishi kerak')
    .max(100, 'Nomi 100 ta belgidan oshmasligi kerak'),
});

export function CategoryModifyView({ onList, categoryId }: CategoryModifyViewProps) {
  const { category, categoryIsLoading } = useCategoryAdmin(categoryId);
  const { mutation: { modifyCategory } } = useCategoryMutation();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<CategoryModifyRequest>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
    }
  });

  useEffect(() => {
    if (category) {
      reset({ title: category.title || '' });
      if (category.image) setImagePreview(category.image);
    }
  }, [category, reset]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data: CategoryModifyRequest) => {
    let imageUrl: string | undefined;
    try {
      if (imageFile) imageUrl = await uploadImageToSupabase(imageFile);

      await modifyCategory.mutateAsync({
        category: { ...data, image: imageUrl ?? category?.image },
        id: categoryId,
      });

      if (imageUrl && category?.image && category.image !== imageUrl) {
        await deleteImageFromSupabase(category.image).catch(() => null);
      }

      toast.success('Kategoriya muvaffaqiyatli yangilandi');
      onList();
    } catch (error) {
      if (imageUrl) await deleteImageFromSupabase(imageUrl).catch(() => null);

      if (error instanceof AxiosError || (error && typeof error === 'object' && 'isAxiosError' in error)) {
        ToastHelper(error as AxiosError);
      } else {
        toast.error(error instanceof Error ? error.message : 'Rasm yuklashda xatolik yuz berdi');
      }
    }
  };

  if (categoryIsLoading) {
    return (
      <AdminLayout>
        <PageHeader title="Kategoriyani tahrirlash" description="Kategoriya ma'lumotlari yuklanmoqda..." />
        <FormSkeleton fields={2} />
      </AdminLayout>
    );
  }

  if (!category) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">Kategoriya topilmadi</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <PageHeader
        title="Kategoriyani tahrirlash"
        description="Kategoriya ma'lumotlarini yangilash"
      />

      <Card className="max-w-2xl shadow-card">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Nomi *</Label>
              <Input
                id="title"
                {...register('title')}
                placeholder="Kategoriya nomini kiriting"
                className={errors.title ? 'border-destructive' : ''}
              />
              {errors.title && (
                <p className="text-sm text-destructive">{errors.title.message}</p>
              )}
            </div>

            {/* Image Preview — click to select file */}
            <div className="space-y-2">
              <Label>Rasm (ixtiyoriy)</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="block cursor-pointer rounded-lg border-2 border-dashed hover:border-primary transition-colors"
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Kategoriya ko'rinishi"
                    className="h-32 w-32 rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center">
                    <Image className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
              </button>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Yuklanmoqda...' : 'Kategoriyani yangilash'}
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
