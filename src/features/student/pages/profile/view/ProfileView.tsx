import {useEffect, useState} from "react";
import {Card, CardContent, CardHeader, CardTitle} from "@/features/student/components/ui/card.tsx";
import {Button} from "@/features/student/components/ui/button.tsx";
import {
    User,
    Mail,
    Trophy,
    Star,
    ChevronLeft,
    ChevronRight,
    CheckCircle,
    XCircle,
    Clock,
    Timer,
    Pencil,
} from "lucide-react";
import {useAuthContext} from "@/app/providers/AuthProvider.tsx";
import {useMyHistory} from "@/features/student/pages/profile/hooks/useMyHistory.tsx";
import {cn} from "@/features/student/lib/utils.ts";
import {QuizHistoryItem} from "@/features/types/quiz.type.ts";
import {useNavigate} from "react-router-dom";
import {HistorySkeleton} from "@/components/common/LoadingSkeletons";

const EXPIRY_MINUTES = 60 * 24 * 30; // 1 oy

function CountdownCell({createdAt}: { createdAt: string }) {
    const getMsLeft = () => {
        const expiresAt = new Date(createdAt).getTime() + EXPIRY_MINUTES * 60 * 1000;
        return Math.max(0, expiresAt - Date.now());
    };

    const [msLeft, setMsLeft] = useState(getMsLeft);

    useEffect(() => {
        const interval = setInterval(() => setMsLeft(getMsLeft()), 60 * 1000);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [createdAt]);

    if (msLeft === 0) {
        return <span className="text-xs text-muted-foreground">O'chirilmoqda...</span>;
    }

    const daysLeft = Math.floor(msLeft / (1000 * 60 * 60 * 24));
    const hoursLeft = Math.floor((msLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const isUrgent = daysLeft < 7;

    return (
        <span className={cn("text-xs font-medium flex items-center gap-1", isUrgent ? "text-destructive" : "text-muted-foreground")}>
            <Timer className="h-3 w-3"/>
            {daysLeft > 0 ? `${daysLeft} kun` : `${hoursLeft} soat`}
        </span>
    );
}

function HistoryRow({item}: { item: QuizHistoryItem }) {
    const isPassed = item.receivedStars > 0;

    const formatDateTime = (dateStr: string) =>
        new Date(dateStr).toLocaleString('uz-UZ', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });

    return (
        <div className="p-3 sm:p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
            {/* Top row: icon + title + right stats */}
            <div className="flex items-start gap-3">
                <div className={cn(
                    "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
                    isPassed ? "bg-success/20" : "bg-destructive/20"
                )}>
                    {isPassed
                        ? <CheckCircle className="h-4 w-4 text-success"/>
                        : <XCircle className="h-4 w-4 text-destructive"/>
                    }
                </div>

                <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm leading-tight truncate">{item.quizTitle}</p>

                    {/* Stats row — wraps on mobile */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
                        <span className="text-xs text-muted-foreground">
                            {Math.round(item.percent)}% &middot; {item.correctCount}/{item.totalQuestions}
                        </span>
                        <span className={cn(
                            "text-xs font-bold",
                            item.receivedBall >= 0 ? "text-success" : "text-destructive"
                        )}>
                            {item.receivedBall >= 0 ? '+' : ''}{item.receivedBall} ball
                        </span>
                        {item.receivedStars > 0 && (
                            <span className="flex items-center gap-0.5">
                                {Array.from({length: Math.min(item.receivedStars, 10)}).map((_, i) => (
                                    <Star key={i} className="h-3 w-3 fill-gold text-gold"/>
                                ))}
                                {item.receivedStars > 10 && (
                                    <span className="text-xs text-gold font-medium ml-0.5">+{item.receivedStars - 10}</span>
                                )}
                            </span>
                        )}
                        <CountdownCell createdAt={item.createdAt}/>
                    </div>

                    {/* Time info */}
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1.5 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 shrink-0"/>
                            <span>{formatDateTime(item.startedAt)}</span>
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 shrink-0"/>
                            <span>{formatDateTime(item.endedAt)}</span>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export const ProfileView = () => {
    const {currentUser} = useAuthContext();
    const {history, total, totalPages, page, setPage, isLoading} = useMyHistory(10);
    const navigate = useNavigate();

    return (
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
            {/* Profile Card */}
            <Card className="shadow-lg">
                <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
                        <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-gold flex items-center justify-center shrink-0 shadow-gold">
                            <span className="text-2xl sm:text-3xl font-bold text-gold-foreground">
                                {currentUser?.fullName?.charAt(0)?.toUpperCase() ?? 'U'}
                            </span>
                        </div>

                        <div className="flex-1 text-center sm:text-left space-y-1.5 sm:space-y-2">
                            <h1 className="text-xl sm:text-2xl font-bold">{currentUser?.fullName}</h1>
                            <div className="flex items-center justify-center sm:justify-start gap-2 text-muted-foreground text-sm">
                                <Mail className="h-4 w-4 shrink-0"/>
                                <span className="truncate max-w-[220px] sm:max-w-none">{currentUser?.email}</span>
                            </div>
                            <div className="flex items-center justify-center sm:justify-start gap-2 text-muted-foreground text-sm">
                                <User className="h-4 w-4 shrink-0"/>
                                <span className="capitalize">{currentUser?.role}</span>
                            </div>
                        </div>

                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => navigate('/student/profile/edit')}
                            className="shrink-0 absolute top-4 right-4 sm:static"
                        >
                            <Pencil className="h-4 w-4"/>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <Card>
                    <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4">
                        <div className="h-9 w-9 sm:h-12 sm:w-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
                            <CheckCircle className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground"/>
                        </div>
                        <div className="text-center sm:text-left">
                            <p className="text-xl sm:text-2xl font-bold">{total}</p>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-tight">Jami urinishlar</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4">
                        <div className="h-9 w-9 sm:h-12 sm:w-12 rounded-xl bg-gradient-gold flex items-center justify-center shrink-0">
                            <Trophy className="h-4 w-4 sm:h-6 sm:w-6 text-gold-foreground"/>
                        </div>
                        <div className="text-center sm:text-left">
                            <p className="text-xl sm:text-2xl font-bold">{currentUser?.totalBall ?? 0}</p>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-tight">Umumiy ball</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4">
                        <div className="h-9 w-9 sm:h-12 sm:w-12 rounded-xl bg-gradient-success flex items-center justify-center shrink-0">
                            <Star className="h-4 w-4 sm:h-6 sm:w-6 text-success-foreground"/>
                        </div>
                        <div className="text-center sm:text-left">
                            <p className="text-xl sm:text-2xl font-bold">
                                {history.reduce((sum, h) => sum + h.receivedStars, 0)}
                            </p>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-tight">Jami yulduzlar</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* History */}
            <Card className="shadow-lg">
                <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2">
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                        <Trophy className="h-5 w-5 text-primary"/>
                        Quiz tarixi
                    </CardTitle>
                </CardHeader>
                <CardContent className="px-3 sm:px-6 pb-4 sm:pb-6">
                    {isLoading ? (
                        <HistorySkeleton />
                    ) : history.length === 0 ? (
                        <p className="text-center text-muted-foreground py-10 text-sm">
                            Hali hech qanday test yechilmagan
                        </p>
                    ) : (
                        <div className="space-y-2 sm:space-y-3">
                            {history.map((item) => (
                                <HistoryRow key={item._id} item={item}/>
                            ))}
                        </div>
                    )}

                    {totalPages > 1 && (
                        <div className="flex items-center justify-between mt-4 sm:mt-6 pt-4 border-t border-border">
                            <p className="text-xs sm:text-sm text-muted-foreground">
                                {page} / {totalPages} sahifa
                            </p>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(page - 1)}
                                    disabled={page === 1}
                                >
                                    <ChevronLeft className="h-4 w-4"/>
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(page + 1)}
                                    disabled={page === totalPages}
                                >
                                    <ChevronRight className="h-4 w-4"/>
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
