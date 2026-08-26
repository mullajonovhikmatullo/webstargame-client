import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {useQuizFlow} from "@/features/student/pages/quiz/hooks/useQuizFlow.tsx";
import {Card, CardContent, CardHeader, CardTitle} from "@/features/student/components/ui/card.tsx";
import {Button} from "@/features/student/components/ui/button.tsx";
import {Progress} from "@/features/student/components/ui/progress.tsx";
import {ArrowRight, Trophy, Home, Loader2, Star, Zap} from "lucide-react";
import {cn} from "@/features/student/lib/utils.ts";
import {StartQuizQuestion, QuizAnswer, SubmitQuizResult} from "@/features/types/quiz.type.ts";
import {toast} from "sonner";
import {QuizQuestionSkeleton} from "@/components/common/LoadingSkeletons";

export const QuizDetail = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const {startQuizAsync, submitQuizAsync, isStarting, isSubmitting} = useQuizFlow(id!);
    const [startedAt, setStartedAt] = useState<string | null>(null);
    const [questions, setQuestions] = useState<StartQuizQuestion[]>([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [answers, setAnswers] = useState<QuizAnswer[]>([]);
    const [result, setResult] = useState<SubmitQuizResult | null>(null);

    useEffect(() => {
        startQuizAsync()
            .then((data) => {
                setQuestions(data.questions);
                setStartedAt(data.startedAt);
            })
            .catch((error: Error & {response?: {data?: {message?: string}}}) => {
                toast.error(error?.response?.data?.message || "Testni boshlashda xato yuz berdi");
            });
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (isStarting || questions.length === 0) {
        return <QuizQuestionSkeleton />;
    }

    const totalQuestions = questions.length;
    const progress = ((currentQuestion + 1) / totalQuestions) * 100;
    const current = questions[currentQuestion];

    const handleNext = async () => {
        if (selectedIndex === null) return;

        const updatedAnswers = [
            ...answers,
            {questionId: current._id, selectedIndices: [selectedIndex]},
        ];
        setAnswers(updatedAnswers);

        if (currentQuestion < totalQuestions - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedIndex(null);
        } else {
            try {
                const res = await submitQuizAsync({
                    answers: updatedAnswers,
                    startedAt: startedAt!,
                });
                setResult(res);
            } catch (error: unknown) {
                const axiosError = error as {response?: {data?: {message?: string}}};
                toast.error(axiosError?.response?.data?.message || "Testni yuborishda xato yuz berdi");
            }
        }
    };

    const handleRetry = () => {
        setQuestions([]);
        setCurrentQuestion(0);
        setSelectedIndex(null);
        setAnswers([]);
        setResult(null);
        setStartedAt(null);

        startQuizAsync()
            .then((data) => {
                setQuestions(data.questions);
                setStartedAt(data.startedAt);
            })
            .catch((error: Error & {response?: {data?: {message?: string}}}) => {
                toast.error(error?.response?.data?.message || "Testni boshlashda xato yuz berdi");
            });
    };

    if (result) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Card className="w-full max-w-md text-center shadow-xl">
                    <CardHeader className="pb-4">
                        <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-4 ${result.isPassed ? 'bg-gradient-gold shadow-gold' : 'bg-muted'}`}>
                            <Trophy className={`w-12 h-12 ${result.isPassed ? 'text-gold-foreground' : 'text-muted-foreground'}`}/>
                        </div>
                        <CardTitle className="text-2xl">
                            {result.isPassed ? "Tabriklaymiz!" : "Mashq qiling!"}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <p className="text-5xl font-bold text-gradient mb-2">{result.percent}%</p>
                            <p className="text-muted-foreground">
                                {result.totalQuestions} ta savoldan {result.correctCount} tasini to'g'ri javob berdingiz
                            </p>
                        </div>

                        {result.isPassed && (
                            <div className="flex flex-col items-center gap-2">
                                <div className="flex items-center gap-2 text-gold">
                                    <Trophy className="h-5 w-5"/>
                                    <span className="font-medium">+{result.receivedBall} ball qo'shildi!</span>
                                </div>
                                {result.bonusBall > 0 && (
                                    <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-1.5">
                                        <Zap className="h-4 w-4 text-amber-500 fill-amber-500"/>
                                        <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                                            +{result.bonusBall} bonus ball (100% uchun!)
                                        </span>
                                    </div>
                                )}
                                {result.receivedStars > 0 && (
                                    <div className="flex items-center gap-1">
                                        {Array.from({length: result.receivedStars}).map((_, i) => (
                                            <Star key={i} className="h-5 w-5 fill-gold text-gold"/>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="flex flex-col gap-3">
                            <Button
                                variant="game"
                                size="lg"
                                onClick={handleRetry}
                                disabled={isStarting}
                            >
                                {isStarting ? <Loader2 className="h-4 w-4 animate-spin mr-2"/> : null}
                                Qayta urinish
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() => navigate("/student/quizzes")}
                            >
                                <Home className="mr-2 h-4 w-4"/>
                                Testlarga qaytish
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            {/* Progress Header */}
            <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                        Savol {currentQuestion + 1} / {totalQuestions}
                    </span>
                </div>
                <Progress value={progress} className="h-3"/>
            </div>

            {/* Question Card */}
            <Card className="shadow-lg">
                <CardHeader className="pb-4">
                    <CardTitle className="text-xl md:text-2xl leading-relaxed">
                        {current.question}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {current.choices.map((choice) => (
                        <button
                            key={choice.index}
                            onClick={() => setSelectedIndex(choice.index)}
                            className={cn(
                                "w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-center gap-3",
                                selectedIndex === choice.index
                                    ? "border-primary bg-primary/10 ring-2 ring-primary"
                                    : "border-border hover:border-primary/50 hover:bg-accent/50"
                            )}
                        >
                            <span className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0",
                                selectedIndex === choice.index
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary text-secondary-foreground"
                            )}>
                                {String.fromCharCode(65 + choice.index)}
                            </span>
                            <span className="flex-1">{choice.text}</span>
                        </button>
                    ))}
                </CardContent>
            </Card>

            {/* Next Button */}
            <div className="flex justify-end">
                <Button
                    variant="game"
                    size="lg"
                    onClick={handleNext}
                    disabled={selectedIndex === null || isSubmitting}
                >
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                    {currentQuestion === totalQuestions - 1 ? "Testni tugatish" : "Keyingi savol"}
                    <ArrowRight className="ml-2 h-5 w-5"/>
                </Button>
            </div>
        </div>
    );
};
