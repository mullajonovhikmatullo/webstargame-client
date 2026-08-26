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
import { useCategoryMutation } from "@/features/admin/pages/categories";
import { ToastHelper } from "@/features/api/errorHandler.ts";
import { AxiosError } from "axios";
import {CategoryCreateRequest} from "@/features";
import { useRef, useState } from 'react';
import { deleteImageFromSupabase, uploadImageToSupabase } from '@/features/admin/supabase';

interface CategoryRegisterViewProps {
  onBack: () => void;
}

const schema = yup.object().shape({
  title: yup
    .string()
    .required('Nomi kiritilishi shart')
    .min(3, 'Nomi kamida 3 ta belgidan iborat bo\'lishi kerak')
    .max(100, 'Nomi 100 ta belgidan oshmasligi kerak'),
});

export function CategoryRegisterView({ onBack }: CategoryRegisterViewProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<CategoryCreateRequest>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
    }
  });

  const { mutation: { registerCategory } } = useCategoryMutation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data: CategoryCreateRequest) => {
    let imageUrl: string | undefined;
    try {
      if (imageFile) imageUrl = await uploadImageToSupabase(imageFile);

      await registerCategory.mutateAsync({ ...data, image: imageUrl });
      toast.success('Kategoriya muvaffaqiyatli yaratildi');
      onBack();
    } catch (error) {
      if (imageUrl) await deleteImageFromSupabase(imageUrl).catch(() => null);

      if (error instanceof AxiosError || (error && typeof error === 'object' && 'isAxiosError' in error)) {
        ToastHelper(error as AxiosError);
      } else {
        toast.error(error instanceof Error ? error.message : 'Rasm yuklashda xatolik yuz berdi');
      }
    }
  };

  return (
    <AdminLayout>
      <PageHeader
        title="Kategoriya yaratish"
        description="Yangi test kategoriyasini qo'shish"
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
                {isSubmitting ? 'Yuklanmoqda...' : 'Kategoriya yaratish'}
              </Button>
              <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>
                Bekor qilish
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
