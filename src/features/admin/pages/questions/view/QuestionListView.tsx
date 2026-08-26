import { useRef, useState } from 'react';
import { Plus, Pencil, Trash2, FileSpreadsheet } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { AdminLayout } from '@/features/admin/components/layout/AdminLayout.tsx';
import { DataTable } from '@/features/admin/components/common/DataTable.tsx';
import { useQuestionsAdmin, useQuestionMutation } from '@/features/admin/pages/questions';
import { useCategoryAdmin } from '@/features/admin/pages/categories';
import { QuestionFlowApi } from '@/features/admin/api';
import { ToastHelper } from '@/features/api/errorHandler.ts';
import { AxiosError } from 'axios';
import { useMutation } from '@tanstack/react-query';

const columns = (onModify, setDeleteId) => [
  {
    key: 'index',
    header: '#',
    render: (_item, index) => <span className="font-medium">{index + 1}</span>,
  },
  {
    key: 'question',
    header: 'Savol',
    render: (item) => <span className="font-medium">{item.question}</span>,
  },
  {
    key: 'choices',
    header: 'Javoblar soni',
    render: (item) => <span>{item.choices?.length || 0}</span>,
  },
  {
    key: 'createdAt',
    header: 'Yaratilgan',
    render: (item) => (
      <span className="text-sm text-muted-foreground">
                {new Date(item.createdAt).toLocaleDateString('uz-UZ', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
            </span>
    ),
  },
  {
    key: 'actions',
    header: 'Amallar',
    className: 'w-32',
    render: (item) => (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild className="h-8 w-8" onClick={() => onModify(item._id)}>
                    <span>
                        <Pencil className="h-4 w-4" />
                    </span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={() => setDeleteId(item._id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
];

export default function QuestionListView({ onRegister, onModify, categoryId }) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { questions, questionsAreLoading, refetchQuestions } = useQuestionsAdmin(categoryId);
  const { category, categoryIsLoading } = useCategoryAdmin(categoryId);
  const { mutation: { deleteQuestion } } = useQuestionMutation();
  const importMutation = useMutation({
    mutationFn: (file: File) => QuestionFlowApi.importQuestionsFromExcel({ file, categoryId }),
  });

  const handleDelete = async () => {
    await deleteQuestion.mutateAsync(deleteId, {
      onSuccess: () => {
        toast.success('Savol muvaffaqiyatli o\'chirildi');
        refetchQuestions();
        setDeleteId(null);
      },
      onError: (error: AxiosError) => ToastHelper(error),
    });
  };

  const handleExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    await importMutation.mutateAsync(file, {
      onSuccess: (data) => {
        toast.success(data.message || 'Savollar import qilindi');
        refetchQuestions();
      },
      onError: (error: AxiosError) => ToastHelper(error),
    });
  };

  return (
    <AdminLayout>
      <PageHeader
        title={categoryIsLoading ? 'Savollar yuklanmoqda...' : category ? `${category.title} savollari` : 'Savollar'}
        description="Savollarni boshqarish"
        breadcrumbs={[{ label: 'Savollar' }]}
        actions={
          <div className="flex gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls"
              className="hidden"
              onChange={handleExcelUpload}
            />
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={importMutation.isPending}
            >
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              {importMutation.isPending ? 'Yuklanmoqda...' : 'Excel yuklash'}
            </Button>
            <Button className="cursor-pointer" onClick={onRegister} asChild>
              <span>
                <Plus className="mr-2 h-4 w-4" />
                Savol qo'shish
              </span>
            </Button>
          </div>
        }
      />

      <DataTable
        data={questions}
        loading={questionsAreLoading || categoryIsLoading}
        columns={columns(onModify, setDeleteId)}
        keyField="_id"
        emptyMessage="Savollar topilmadi. Birinchi savolingizni yarating!"
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Savolni o'chirish"
        description="Ushbu savolni o'chirishni xohlaysizmi? Bu amalni qaytarib bo'lmaydi."
        confirmLabel="O'chirish"
        onConfirm={handleDelete}
        variant="destructive"
      />
    </AdminLayout>
  );
}
