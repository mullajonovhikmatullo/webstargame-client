import { createClient } from '@supabase/supabase-js';

const supabaseUrl = String(import.meta.env.VITE_SUPABASE_URL ?? '').trim();
const supabaseKey = String(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '').trim();
const storageBucket = String(
  import.meta.env.VITE_SUPABASE_STORAGE_BUCKET ?? 'WebstarGamification',
).trim();

const getSupabase = () => {
  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      'Supabase sozlamalari topilmadi. VITE_SUPABASE_URL va VITE_SUPABASE_PUBLISHABLE_KEY ni tekshiring.',
    );
  }

  return createClient(supabaseUrl, supabaseKey);
};

const getFilePath = (imageUrl: string) => {
  const url = new URL(imageUrl);
  const pathSegments = url.pathname.split('/').filter(Boolean);
  const publicSegmentIndex = pathSegments.indexOf('public');

  if (publicSegmentIndex < 0) return null;

  const bucket = decodeURIComponent(pathSegments[publicSegmentIndex + 1] ?? '');
  if (bucket !== storageBucket) return null;

  const filePath = pathSegments
    .slice(publicSegmentIndex + 2)
    .map((segment) => decodeURIComponent(segment))
    .join('/');

  return filePath || null;
};

export const deleteImageFromSupabase = async (imageUrl: string) => {
  const filePath = getFilePath(imageUrl);
  if (!filePath) return;

  const { error } = await getSupabase().storage.from(storageBucket).remove([filePath]);
  if (error) throw new Error(`Supabase rasmni o'chira olmadi: ${error.message}`);
};

export const uploadImageToSupabase = async (file: File) => {
  if (!file.type.startsWith('image/')) {
    throw new Error('Faqat rasm fayllarini yuklash mumkin.');
  }

  const maxFileSize = 5 * 1024 * 1024;
  if (file.size > maxFileSize) {
    throw new Error('Rasm hajmi 5 MB dan katta bo\'lmasligi kerak.');
  }

  const extension = file.name.includes('.')
    ? `.${file.name.split('.').pop()?.toLowerCase()}`
    : '';
  const randomId = typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const filePath = `categories/${randomId}${extension}`;
  let uploadError: Error | null = null;
  let storageError: { message: string } | null = null;

  try {
    const result = await getSupabase().storage.from(storageBucket).upload(filePath, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false,
    });
    storageError = result.error;
  } catch (error) {
    uploadError = error instanceof Error ? error : new Error(String(error));
  }

  if (uploadError || storageError) {
    throw new Error(
      `Supabase rasm yuklashda xatolik: ${uploadError?.message ?? storageError?.message}`,
    );
  }

  const { data: urlData } = getSupabase().storage.from(storageBucket).getPublicUrl(filePath);

  return urlData.publicUrl;
};
