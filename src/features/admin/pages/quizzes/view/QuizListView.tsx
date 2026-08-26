import {useState} from 'react';
import {Plus, Pencil, Trash2, Eye, GripVertical, Star} from 'lucide-react';
import {PageHeader} from '@/components/common/PageHeader';
import {ConfirmDialog} from '@/components/common/ConfirmDialog';
import {Button} from '@/components/ui/button';
import {toast} from 'sonner';
import {AdminLayout} from "@/features/admin/components/layout/AdminLayout.tsx";
import {useQuizzesAdmin, useQuizMutation} from "@/features/admin/pages/quizzes";
import {ToastHelper} from "@/features/api/errorHandler.ts";
import {AxiosError} from "axios";
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    SortableContext,
    verticalListSortingStrategy,
    useSortable,
    arrayMove,
} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';
import {Quiz} from "@/features";
import { Skeleton } from '@/components/ui/skeleton';

function SortableRow({quiz, index, onModify, setDeleteId, onDetail}: {
    quiz: Quiz;
    index: number;
    onModify: (id: string) => void;
    setDeleteId: (id: string) => void;
    onDetail: (id: string) => void;
}) {
    const {attributes, listeners, setNodeRef, transform, transition, isDragging} = useSortable({id: quiz._id});

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <tr ref={setNodeRef} style={style} className="border-b hover:bg-muted/50">
            <td className="px-4 py-3 w-8">
                <button
                    {...attributes}
                    {...listeners}
                    className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground touch-none"
                >
                    <GripVertical className="h-4 w-4"/>
                </button>
            </td>
            <td className="px-4 py-3 text-sm text-muted-foreground">{index + 1}</td>
            <td className="px-4 py-3 font-medium">{quiz.title}</td>
            <td className="px-4 py-3 text-sm text-muted-foreground">{quiz.categoryId?.title || 'N/A'}</td>
            <td className="px-4 py-3 text-sm">{quiz.questionCount}</td>
            <td className="px-4 py-3">
                <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400"/>
                    <span className="text-sm font-medium">{quiz.maxStars}</span>
                </div>
            </td>
            <td className="px-4 py-3 text-sm text-muted-foreground">
                {new Date(quiz.createdAt).toLocaleDateString('uz-UZ', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                })}
            </td>
            <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onDetail(quiz._id)}>
                        <Eye className="h-4 w-4"/>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onModify(quiz._id)}>
                        <Pencil className="h-4 w-4"/>
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setDeleteId(quiz._id)}
                    >
                        <Trash2 className="h-4 w-4"/>
                    </Button>
                </div>
            </td>
        </tr>
    );
}

export default function QuizListView({onRegister, onModify, onDetail}) {
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [localQuizzes, setLocalQuizzes] = useState<Quiz[] | null>(null);

    const {quizzes, quizzesAreLoading, refetchQuizzes} = useQuizzesAdmin();
    const {mutation: {deleteQuiz, reorderQuizzes}} = useQuizMutation();

    const displayed = localQuizzes ?? (quizzes ? [...quizzes].sort((a, b) => a.order - b.order) : []);

    const sensors = useSensors(useSensor(PointerSensor));

    const handleDragEnd = async (event: DragEndEvent) => {
        const {active, over} = event;
        if (!over || active.id === over.id) return;

        const oldIndex = displayed.findIndex(q => q._id === active.id);
        const newIndex = displayed.findIndex(q => q._id === over.id);
        const reordered = arrayMove(displayed, oldIndex, newIndex);

        setLocalQuizzes(reordered);

        const orders = reordered.map((q, i) => ({id: q._id, order: i}));
        await reorderQuizzes.mutateAsync(orders, {
            onSuccess: () => toast.success('Tartib saqlandi'),
            onError: (error: AxiosError) => {
                ToastHelper(error);
                setLocalQuizzes(null);
            },
        });
    };

    const handleDelete = async () => {
        await deleteQuiz.mutateAsync(deleteId, {
            onSuccess: () => {
                toast.success('Test muvaffaqiyatli o\'chirildi');
                setLocalQuizzes(null);
                refetchQuizzes();
                setDeleteId(null);
            },
            onError: (error: AxiosError) => ToastHelper(error)
        });
    };

    return (
        <AdminLayout>
            <PageHeader
                title="Testlar"
                description="Testlarni boshqarish"
                breadcrumbs={[{label: 'Testlar'}]}
                actions={
                    <Button className='cursor-pointer' onClick={onRegister} asChild>
                        <span>
                            <Plus className="mr-2 h-4 w-4"/>
                            Test qo'shish
                        </span>
                    </Button>
                }
            />

            <div className="rounded-md border">
                <table className="w-full text-sm">
                    <thead>
                    <tr className="border-b bg-muted/50">
                        <th className="px-4 py-3 w-8"/>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">#</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Nomi</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Kategoriya</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Savollar soni</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Max yulduz</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Yaratilgan</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground w-32">Amallar</th>
                    </tr>
                    </thead>
                    <tbody>
                    {quizzesAreLoading ? (
                        Array.from({length: 6}).map((_, index) => (
                            <tr key={`quiz-skeleton-${index}`} className="border-b">
                                {Array.from({length: 8}).map((__, cellIndex) => (
                                    <td key={cellIndex} className="px-4 py-3">
                                        <Skeleton className={cellIndex === 7 ? 'h-8 w-24' : 'h-4 w-3/4'} />
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : displayed.length === 0 ? (
                        <tr>
                            <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                                Testlar topilmadi. Birinchi testingizni yarating!
                            </td>
                        </tr>
                    ) : (
                        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                            <SortableContext items={displayed.map(q => q._id)} strategy={verticalListSortingStrategy}>
                                {displayed.map((quiz, index) => (
                                    <SortableRow
                                        key={quiz._id}
                                        quiz={quiz}
                                        index={index}
                                        onModify={onModify}
                                        setDeleteId={setDeleteId}
                                        onDetail={onDetail}
                                    />
                                ))}
                            </SortableContext>
                        </DndContext>
                    )}
                    </tbody>
                </table>
            </div>

            <ConfirmDialog
                open={!!deleteId}
                onOpenChange={() => setDeleteId(null)}
                title="Testni o'chirish"
                description="Ushbu testni o'chirishni xohlaysizmi? Bu amalni qaytarib bo'lmaydi."
                confirmLabel="O'chirish"
                onConfirm={handleDelete}
                variant="destructive"
            />
        </AdminLayout>
    );
}
