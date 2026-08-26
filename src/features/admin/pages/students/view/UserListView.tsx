import { useState } from 'react';
import { Plus, Pencil, Trash2, RotateCcw, AlertTriangle } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { AdminLayout } from '@/features/admin/components/layout/AdminLayout.tsx';
import { DataTable } from '@/features/admin/components/common/DataTable.tsx';
import { useUsersAdmin, useUserMutation } from '@/features/admin/pages/students';
import { AdminFlowApi } from '@/features/admin/api';
import { ToastHelper } from '@/features/api/errorHandler.ts';
import { AxiosError } from 'axios';
import { useMutation } from '@tanstack/react-query';

const columns = (onModify, setDeleteId, onToggleActive, setResetId) => [
  {
    key: 'index',
    header: '#',
    render: (_item, index) => <span>{index + 1}</span>,
  },
  {
    key: 'email',
    header: 'Email',
    render: (item) => <span className="font-medium">{item.email}</span>,
  },
  {
    key: 'fullName',
    header: "To'liq ism",
    render: (item) => <span>{item.fullName}</span>,
  },
  {
    key: 'totalBall',
    header: 'Ball',
    render: (item) => <span className="font-medium text-primary">{item.totalBall ?? 0}</span>,
  },
  {
    key: 'isActive',
    header: 'Holat',
    render: (item) => (
      <Switch
        checked={item.isActive}
        onCheckedChange={(checked) => onToggleActive(item._id, checked)}
      />
    ),
  },
  {
    key: 'actions',
    header: 'Amallar',
    className: 'w-40',
    render: (item) => (
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" asChild className="h-8 w-8" onClick={() => onModify(item._id)}>
          <span><Pencil className="h-4 w-4" /></span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-amber-600 hover:bg-amber-50 hover:text-amber-700"
          onClick={() => setResetId(item._id)}
          title="Ball va yulduzlarni tozalash"
        >
          <RotateCcw className="h-4 w-4" />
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

export default function UserListView({ onRegister, onModify }) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [resetId, setResetId] = useState<string | null>(null);
  const [resetAllOpen, setResetAllOpen] = useState(false);
  const [resetAllConfirmText, setResetAllConfirmText] = useState('');

  const { users, usersAreLoading, refetchUsers } = useUsersAdmin();
  const { mutation: { deleteUser, modifyUser } } = useUserMutation();
  const resetMutation = useMutation({ mutationFn: (id: string) => AdminFlowApi.resetStudentStats(id) });
  const resetAllMutation = useMutation({ mutationFn: () => AdminFlowApi.resetAllStudentsStats() });

  const handleToggleActive = async (id: string, isActive: boolean) => {
    await modifyUser.mutateAsync({ params: { isActive }, id }, {
      onSuccess: () => {
        toast.success(isActive ? "O'quvchi faollashtirildi" : "O'quvchi o'chirildi");
        refetchUsers();
      },
      onError: (error: AxiosError) => ToastHelper(error),
    });
  };

  const handleDelete = async () => {
    await deleteUser.mutateAsync(deleteId, {
      onSuccess: () => {
        toast.success("O'quvchi muvaffaqiyatli o'chirildi");
        refetchUsers();
        setDeleteId(null);
      },
      onError: (error: AxiosError) => ToastHelper(error),
    });
  };

  const handleReset = async () => {
    await resetMutation.mutateAsync(resetId, {
      onSuccess: () => {
        toast.success('Ball va yulduzlar muvaffaqiyatli tozalandi');
        refetchUsers();
        setResetId(null);
      },
      onError: (error: AxiosError) => ToastHelper(error),
    });
  };

  const handleResetAll = async () => {
    await resetAllMutation.mutateAsync(undefined, {
      onSuccess: () => {
        toast.success("Barcha talabalarning statistikasi tozalandi");
        refetchUsers();
        setResetAllOpen(false);
        setResetAllConfirmText('');
      },
      onError: (error: AxiosError) => ToastHelper(error),
    });
  };

  return (
    <AdminLayout>
      <PageHeader
        title="O'quvchilar"
        description="O'quvchilarni boshqarish"
        breadcrumbs={[{ label: "O'quvchilar" }]}
        actions={
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="text-destructive border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
              onClick={() => { setResetAllOpen(true); setResetAllConfirmText(''); }}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Hammasini reset
            </Button>
            <Button className="cursor-pointer" onClick={onRegister} asChild>
              <span>
                <Plus className="mr-2 h-4 w-4" />
                O'quvchi qo'shish
              </span>
            </Button>
          </div>
        }
      />

      <DataTable
        data={users}
        loading={usersAreLoading}
        columns={columns(onModify, setDeleteId, handleToggleActive, setResetId)}
        keyField="_id"
        emptyMessage="O'quvchilar topilmadi. Birinchi foydalanuvchingizni yarating!"
      />

      {/* Reset single student */}
      <ConfirmDialog
        open={!!resetId}
        onOpenChange={() => setResetId(null)}
        title="Statistikani tozalash"
        description="Bu o'quvchining barcha ball, yulduz va quiz tarixi o'chiriladi. Bu amalni qaytarib bo'lmaydi."
        confirmLabel="Tozalash"
        onConfirm={handleReset}
        variant="destructive"
      />

      {/* Delete student */}
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="O'quvchini o'chirish"
        description="Ushbu foydalanuvchini o'chirishni xohlaysizmi? Bu amalni qaytarib bo'lmaydi."
        confirmLabel="O'chirish"
        onConfirm={handleDelete}
        variant="destructive"
      />

      {/* Reset ALL students — requires typing "delete" */}
      <Dialog open={resetAllOpen} onOpenChange={(open) => { setResetAllOpen(open); setResetAllConfirmText(''); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Barcha statistikani tozalash
            </DialogTitle>
            <DialogDescription className="pt-1">
              Bu amalni bajarish <span className="font-semibold text-foreground">barcha talabalarning</span> ball,
              yulduz va quiz tarixini butunlay o'chiradi. Bu amalni <span className="font-semibold text-foreground">qaytarib bo'lmaydi</span>.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <p className="text-sm text-muted-foreground">
              Davom etish uchun quyidagi maydonga{' '}
              <span className="font-mono font-semibold text-foreground bg-muted px-1.5 py-0.5 rounded">delete</span>{' '}
              deb yozing:
            </p>
            <Input
              value={resetAllConfirmText}
              onChange={(e) => setResetAllConfirmText(e.target.value)}
              placeholder="delete"
              className={resetAllConfirmText && resetAllConfirmText !== 'delete' ? 'border-destructive' : ''}
            />
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => { setResetAllOpen(false); setResetAllConfirmText(''); }}
            >
              Bekor qilish
            </Button>
            <Button
              variant="destructive"
              disabled={resetAllConfirmText !== 'delete' || resetAllMutation.isPending}
              onClick={handleResetAll}
            >
              {resetAllMutation.isPending ? 'Tozalanmoqda...' : 'Hammasini tozalash'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
