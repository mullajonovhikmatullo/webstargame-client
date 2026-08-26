import {ArrowLeft} from 'lucide-react';
import {PageHeader} from '@/components/common/PageHeader';
import {Card, CardContent} from '@/components/ui/card';
import {Label} from '@/components/ui/label';
import {Button} from '@/components/ui/button';
import {AdminLayout} from "@/features/admin/components/layout/AdminLayout.tsx";
import {useQuizAdmin} from "@/features/admin/pages/quizzes";
import { FormSkeleton } from '@/components/common/LoadingSkeletons';

interface QuizDetailViewProps {
    onBack: () => void;
    quizId: string;
}

export function QuizDetailView({onBack, quizId}: QuizDetailViewProps) {
    const {quiz: data, quizIsLoading} = useQuizAdmin(quizId);

    const quiz = data?.quiz;
    const questions = data?.questions;

    if (quizIsLoading) {
        return (
            <AdminLayout>
                <PageHeader title="Test tafsilotlari" description="Test ma'lumotlari yuklanmoqda..." />
                <FormSkeleton fields={6} wide />
            </AdminLayout>
        );
    }

    if (!quiz) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center min-h-[400px]">
                    <p className="text-muted-foreground">Test topilmadi</p>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <PageHeader
                title={quiz.title}
                description="Test tafsilotlari"
                breadcrumbs={[{label: 'Testlar'}, {label: quiz.title}]}
                actions={
                    <Button variant="outline" onClick={onBack}>
                        <ArrowLeft className="mr-2 h-4 w-4"/>
                        Orqaga
                    </Button>
                }
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Asosiy ma'lumotlar */}
                <Card className="shadow-card">
                    <CardContent className="pt-6 space-y-4">
                        <h3 className="font-semibold text-base border-b pb-2">Asosiy ma'lumotlar</h3>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <Label className="text-muted-foreground">Kategoriya</Label>
                                <span className="font-medium">{quiz.categoryId?.title || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <Label className="text-muted-foreground">Tavsif</Label>
                                <span className="font-medium text-right max-w-[60%]">{quiz.description || '—'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <Label className="text-muted-foreground">Savollar soni</Label>
                                <span className="font-medium">{quiz.questionCount}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <Label className="text-muted-foreground">Test vaqti</Label>
                                <span className="font-medium">{quiz.quizTime}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <Label className="text-muted-foreground">Maksimal ball</Label>
                                <span className="font-medium">{quiz.maxBall}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <Label className="text-muted-foreground">Maksimal yulduz</Label>
                                <span className="font-medium">{quiz.maxStars}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <Label className="text-muted-foreground">Yaratilgan</Label>
                                <span className="text-sm text-muted-foreground">
                                    {new Date(quiz.createdAt).toLocaleDateString('uz-UZ', {
                                        year: 'numeric', month: 'short', day: 'numeric'
                                    })}
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Qoidalar */}
                <Card className="shadow-card">
                    <CardContent className="pt-6 space-y-4">
                        <h3 className="font-semibold text-base border-b pb-2">Qoidalar</h3>

                        <div className="grid grid-cols-4 gap-2 text-xs font-medium text-muted-foreground">
                            <span>Min %</span>
                            <span>Max %</span>
                            <span>Ball</span>
                            <span>Yulduz</span>
                        </div>

                        {quiz.rule?.map((r, i) => (
                            <div key={i} className="grid grid-cols-4 gap-2 text-sm py-2 border-b last:border-0">
                                <span>{r.minPercent}%</span>
                                <span>{r.maxPercent}%</span>
                                <span>{r.score}</span>
                                <span>{'⭐'.repeat(r.stars) || '—'}</span>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Savollar */}
            {questions && questions.length > 0 && (
                <Card className="shadow-card mt-6">
                    <CardContent className="pt-6 space-y-4">
                        <h3 className="font-semibold text-base border-b pb-2">
                            Savollar ({questions.length} ta)
                        </h3>

                        <div className="space-y-4">
                            {questions.map((q, i) => (
                                <div key={q._id} className="border rounded-lg p-4 space-y-2">
                                    <p className="font-medium text-sm">{i + 1}. {q.question}</p>
                                    <div className="grid grid-cols-2 gap-2">
                                        {q.choices?.map((choice, ci) => (
                                            <div
                                                key={ci}
                                                className={`text-sm px-3 py-1.5 rounded-md border ${
                                                    choice.isCorrect
                                                        ? 'bg-green-50 border-green-300 text-green-700'
                                                        : 'bg-muted/40'
                                                }`}
                                            >
                                                {choice.text}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </AdminLayout>
    );
}
