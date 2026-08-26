import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/features/student/components/ui/card.tsx";
import {Button} from "@/features/student/components/ui/button.tsx";
import {Link} from "react-router-dom";
import {BookOpen, Clock, HelpCircle, Lock, Star, CheckCircle, Trophy} from "lucide-react";
import {useFindAllQuiz} from '../hooks/useFindAllQuiz';
import {cn} from "@/features/student/lib/utils.ts";
import {StudentQuiz} from "@/features/types/quiz.type.ts";
import {QuizGridSkeleton} from "@/components/common/LoadingSkeletons";
import {Skeleton} from "@/components/ui/skeleton";

function StarProgress({bestStars, maxStars}: { bestStars: number; maxStars: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({length: maxStars}).map((_, i) => (
                <Star
                    key={i}
                    className={cn(
                        "h-3.5 w-3.5",
                        i < bestStars ? "fill-gold text-gold" : "text-muted-foreground/40"
                    )}
                />
            ))}
        </div>
    );
}

function CategoryImage({quiz, isLocked}: { quiz: StudentQuiz; isLocked: boolean }) {
    const image = quiz.category?.image;

    if (image) {
        return (
            <div className="relative w-full h-36 overflow-hidden rounded-t-xl">
                <img
                    src={image}
                    alt={quiz.category?.title}
                    className={cn(
                        "w-full h-full object-cover",
                        isLocked && "grayscale opacity-60"
                    )}
                />
                {isLocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Lock className="h-8 w-8 text-white drop-shadow"/>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className={cn(
            "w-full h-36 flex items-center justify-center rounded-t-xl",
            isLocked ? "bg-muted" : "bg-gradient-primary"
        )}>
            {isLocked
                ? <Lock className="h-10 w-10 text-muted-foreground"/>
                : <BookOpen className="h-10 w-10 text-primary-foreground opacity-80"/>
            }
        </div>
    );
}

function QuizCard({quiz}: { quiz: StudentQuiz }) {
    const isLocked = quiz.isLocked;
    const isCompleted = quiz.status === 'completed';

    return (
        <Card className={cn(
            "relative overflow-hidden transition-all p-0",
            isLocked ? "opacity-70 cursor-not-allowed" : "card-hover"
        )}>
            {/* Status badge */}
            {isCompleted && !isLocked && (
                <div className="absolute top-3 right-3 z-10">
                    <div className="bg-success/90 rounded-full p-1 backdrop-blur-sm">
                        <CheckCircle className="h-4 w-4 text-white"/>
                    </div>
                </div>
            )}

            <CategoryImage quiz={quiz} isLocked={isLocked}/>

            <CardHeader className="pb-2 pt-4 px-4">
                <CardTitle className="text-base leading-tight line-clamp-2">{quiz.title}</CardTitle>
                {quiz.bestStars > 0 && (
                    <StarProgress bestStars={quiz.bestStars} maxStars={quiz.maxStars}/>
                )}
            </CardHeader>

            <CardContent className="space-y-3 px-4 pb-4">
                <CardDescription className="text-sm line-clamp-2">
                    {isLocked
                        ? "Oldingi testni to'liq yulduz bilan yakunlang"
                        : quiz.description
                    }
                </CardDescription>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <HelpCircle className="h-4 w-4"/>
                        {quiz.questionCount} ta savol
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4"/>
                        {quiz.quizTime}
                    </span>
                </div>

                {/* Max stars to pass — prominent */}
                <div className={cn(
                    "flex items-center gap-1.5 rounded-lg px-3 py-2",
                    isLocked ? "bg-muted" : "bg-amber-50 dark:bg-amber-950/30"
                )}>
                    <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">O'tish uchun:</span>
                    <Star className="h-4 w-4 fill-gold text-gold shrink-0"/>
                    <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
                        {quiz.maxStars} yulduz
                    </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5">
                        <Trophy className="h-4 w-4 text-primary"/>
                        <span className="font-bold text-primary">{quiz.maxBall} ball</span>
                    </div>

                    {isLocked ? (
                        <Button variant="outline" size="sm" disabled>
                            <Lock className="h-4 w-4 mr-1"/>
                            Qulflangan
                        </Button>
                    ) : (
                        <Link to={`/student/quizzes/${quiz._id}`}>
                            <Button variant="game" size="sm">
                                {isCompleted ? "Qayta urinish" : "Boshlash"}
                            </Button>
                        </Link>
                    )}
                </div>

                {/* Best score row */}
                {quiz.bestScore !== 0 && (
                    <div className="text-xs text-muted-foreground border-t pt-2 flex items-center justify-between">
                        <span>Eng yaxshi natija:</span>
                        <span className={cn(
                            "font-medium",
                            quiz.bestScore > 0 ? "text-success" : "text-destructive"
                        )}>
                            {quiz.bestScore > 0 ? '+' : ''}{quiz.bestScore} ball
                        </span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

const QuizList = () => {
    const {quizzes, quizzesAreLoading} = useFindAllQuiz();

    if (quizzesAreLoading) {
        return (
            <div className="space-y-6">
                <div>
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-8 w-8 rounded-md" />
                        <Skeleton className="h-10 w-40" />
                    </div>
                    <Skeleton className="mt-2 h-5 w-64" />
                </div>
                <QuizGridSkeleton />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
                    <BookOpen className="h-8 w-8 text-primary"/>
                    Testlar
                </h1>
                <p className="text-muted-foreground mt-1 text-lg">
                    Bilimingizni sinab ko'ring
                </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {quizzes.map((quiz) => (
                    <QuizCard key={quiz._id} quiz={quiz}/>
                ))}
            </div>
        </div>
    );
};

export default QuizList;
