import {Card, CardContent, CardHeader, CardTitle} from "@/features/student/components/ui/card.tsx";
import {Progress} from "@/features/student/components/ui/progress.tsx";
import {Button} from "@/features/student/components/ui/button.tsx";
import {Link} from "react-router-dom";
import {Star, Trophy, Target, BookOpen, ArrowRight, Zap, Medal} from "lucide-react";
import {useDashboardStats} from "../hooks/useDashboardStats.ts";
import {useAuthContext} from "@/app/providers/AuthProvider.tsx";
import {cn} from "@/features/student/lib/utils.ts";
import {Skeleton} from "@/components/ui/skeleton";
import {HistorySkeleton} from "@/components/common/LoadingSkeletons";

const DAILY_GOAL = 5;

export const Dashboard = () => {
    const {currentUser} = useAuthContext();
    const {stats, statsAreLoading} = useDashboardStats();
    const recentHistory = stats?.recentHistory ?? [];

    const firstName = currentUser?.fullName?.split(' ')[0] ?? '...';
    const todayPercent = stats ? Math.min(100, Math.round((stats.todayAttempts / DAILY_GOAL) * 100)) : 0;
    const starsPercent = stats?.maxPossibleStars
        ? Math.round((stats.totalStars / stats.maxPossibleStars) * 100)
        : 0;

    return (
        <div className="space-y-6 md:space-y-8">
            {/* Welcome */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold">
                        Xush kelibsiz, <span className="text-gradient">{firstName}!</span>
                    </h1>
                    <p className="text-muted-foreground mt-1 text-lg">
                        O'rganishni davom ettirish uchun tayyor?
                    </p>
                </div>
                <div className="flex items-center gap-2 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 px-4 py-2 rounded-full">
                    <Target className="w-5 h-5 text-primary"/>
                    <span className="font-bold text-primary">
                        Bugun: {statsAreLoading ? '...' : stats?.todayAttempts ?? 0} / {DAILY_GOAL} urinish
                    </span>
                </div>
            </div>

            {/* Stats Grid */}
            {statsAreLoading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" role="status" aria-label="Statistikalar yuklanmoqda">
                    {Array.from({length: 4}).map((_, index) => (
                        <Card key={index} className="bg-gradient-to-br from-card to-accent/30">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                        <Skeleton className="h-4 w-24" />
                                        <Skeleton className="h-9 w-20" />
                                        <Skeleton className="h-4 w-12" />
                                    </div>
                                    <Skeleton className="h-14 w-14 rounded-2xl" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Total Ball */}
                    <Card className="card-hover bg-gradient-to-br from-card to-accent/30">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Umumiy ball</p>
                                    <p className="text-3xl font-bold text-gradient">
                                        {Number(stats?.totalBall ?? 0).toLocaleString()}
                                    </p>
                                    <p className="text-sm text-muted-foreground mt-1">ball</p>
                                </div>
                                <div className="h-14 w-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                                    <Trophy className="h-7 w-7 text-primary-foreground"/>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Rank */}
                    <Card className="card-hover bg-gradient-to-br from-card to-gold/10">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Reyting o'rni</p>
                                    <p className="text-3xl font-bold">#{stats?.rank ?? '—'}</p>
                                    <p className="text-sm text-gold mt-1 font-medium">Reyting</p>
                                </div>
                                <div className="h-14 w-14 rounded-2xl bg-gradient-gold flex items-center justify-center shadow-gold">
                                    <Medal className="h-7 w-7 text-gold-foreground"/>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quizzes Completed */}
                    <Card className="card-hover bg-gradient-to-br from-card to-success/10">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Tugatilgan testlar</p>
                                    <p className="text-3xl font-bold">{stats?.quizzesCompleted ?? 0}</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        / {stats?.totalQuizzes ?? 0} ta
                                    </p>
                                </div>
                                <div className="h-14 w-14 rounded-2xl bg-gradient-success flex items-center justify-center">
                                    <BookOpen className="h-7 w-7 text-success-foreground"/>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Total Stars */}
                    <Card className="card-hover bg-gradient-to-br from-card to-amber-500/10">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Yulduzlar</p>
                                    <p className="text-3xl font-bold">{stats?.totalStars ?? 0}</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        / {stats?.maxPossibleStars ?? 0} ta
                                    </p>
                                </div>
                                <div className="h-14 w-14 rounded-2xl bg-amber-400 flex items-center justify-center">
                                    <Star className="h-7 w-7 text-white"/>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Progress bars */}
            <div className="grid md:grid-cols-2 gap-4">
                {/* Today's progress */}
                <Card className="shadow-lg">
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Target className="h-5 w-5 text-primary"/>
                                Kunlik maqsad
                            </CardTitle>
                            <span className="text-xl font-bold text-gradient">{todayPercent}%</span>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {statsAreLoading ? (
                            <div className="space-y-3">
                                <Skeleton className="h-3 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                            </div>
                        ) : (
                            <>
                                <Progress value={todayPercent} className="h-3"/>
                                <p className="text-sm text-muted-foreground mt-2">
                                    {stats && stats.todayAttempts >= DAILY_GOAL
                                        ? "Kunlik maqsadga erishdingiz!"
                                        : `Maqsadga yetish uchun yana ${DAILY_GOAL - (stats?.todayAttempts ?? 0)} ta test yechish kerak`
                                    }
                                </p>
                            </>
                        )}
                    </CardContent>
                </Card>

                {/* Stars progress */}
                <Card className="shadow-lg">
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Star className="h-5 w-5 text-amber-400"/>
                                Yulduzlar jarayoni
                            </CardTitle>
                            <span className="text-xl font-bold text-amber-500">{starsPercent}%</span>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {statsAreLoading ? (
                            <div className="space-y-3">
                                <Skeleton className="h-3 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                            </div>
                        ) : (
                            <>
                                <Progress value={starsPercent} className="h-3 [&>div]:bg-amber-400"/>
                                <p className="text-sm text-muted-foreground mt-2">
                                    {stats?.totalStars ?? 0} / {stats?.maxPossibleStars ?? 0} yulduz to'plandi
                                </p>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Bottom section */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent History */}
                <Card className="shadow-lg">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="h-5 w-5 text-primary"/>
                                So'nggi urinishlar
                            </CardTitle>
                            <Link to="/student/profile">
                                <Button variant="ghost" size="sm" className="text-primary">
                                    Barchasi
                                    <ArrowRight className="ml-1 h-4 w-4"/>
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {statsAreLoading ? (
                            <HistorySkeleton />
                        ) : recentHistory.length === 0 ? (
                            <p className="text-sm text-muted-foreground text-center py-4">
                                Hali hech qanday test yechmadingiz
                            </p>
                        ) : (
                            recentHistory.map((item) => (
                                <div
                                    key={item._id}
                                    className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                                >
                                    <div className="min-w-0 flex-1">
                                        <p className="font-medium truncate">{item.quizTitle}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {new Date(item.startedAt).toLocaleDateString('uz-UZ')}
                                        </p>
                                    </div>
                                    <div className="text-right ml-3 shrink-0">
                                        <p className={cn(
                                            "font-bold text-sm",
                                            item.receivedBall > 0 ? "text-success" : "text-destructive"
                                        )}>
                                            {item.receivedBall > 0 ? '+' : ''}{item.receivedBall} ball
                                        </p>
                                        <p className="text-xs text-muted-foreground">{item.percent}%</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Zap className="h-5 w-5 text-warning"/>
                            Tezkor harakatlar
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <Link to="/student/quizzes" className="block">
                            <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 hover:shadow-lg transition-all cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow">
                                        <BookOpen className="h-6 w-6 text-primary-foreground"/>
                                    </div>
                                    <div>
                                        <p className="font-semibold">Test boshlash</p>
                                        <p className="text-sm text-muted-foreground">Bilimingizni sinab ko'ring</p>
                                    </div>
                                    <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"/>
                                </div>
                            </div>
                        </Link>

                        <Link to="/student/leaderboard" className="block">
                            <div className="p-4 rounded-xl bg-gradient-to-r from-gold/10 to-gold/5 border border-gold/20 hover:shadow-lg transition-all cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-xl bg-gradient-gold flex items-center justify-center group-hover:shadow-gold transition-shadow">
                                        <Trophy className="h-6 w-6 text-gold-foreground"/>
                                    </div>
                                    <div>
                                        <p className="font-semibold">Reyting</p>
                                        <p className="text-sm text-muted-foreground">O'z o'rningizni ko'ring</p>
                                    </div>
                                    <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground group-hover:text-gold transition-colors"/>
                                </div>
                            </div>
                        </Link>

                        <Link to="/student/profile" className="block">
                            <div className="p-4 rounded-xl bg-gradient-to-r from-success/10 to-success/5 border border-success/20 hover:shadow-lg transition-all cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-xl bg-gradient-success flex items-center justify-center">
                                        <Medal className="h-6 w-6 text-success-foreground"/>
                                    </div>
                                    <div>
                                        <p className="font-semibold">Profil</p>
                                        <p className="text-sm text-muted-foreground">Natijalar va tarix</p>
                                    </div>
                                    <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground group-hover:text-success transition-colors"/>
                                </div>
                            </div>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
