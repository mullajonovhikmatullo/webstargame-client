import {
    FolderTree,
    FileQuestion,
    Users,
    GraduationCap,
    UsersRound,
    TrendingUp,
    BookOpen,
    Trophy,
    Zap,
    HelpCircle,
    Activity,
} from 'lucide-react';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Skeleton} from '@/components/ui/skeleton';
import {AdminLayout} from '@/features/admin/components/layout/AdminLayout.tsx';
import {PageHeader} from '@/components/common/PageHeader';
import {useAdminDashboard} from '@/features/admin/pages/dashboard/useAdminDashboard.ts';
import {cn} from '@/features/admin/lib/utils.ts';

interface StatCardProps {
    title: string;
    value: number | string | undefined;
    icon: React.ElementType;
    color: string;
    iconBg: string;
}

function StatCard({title, value, icon: Icon, color, iconBg}: StatCardProps) {
    return (
        <Card className="shadow-card">
            <CardContent className="p-5">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted-foreground mb-1">{title}</p>
                        <p className={cn('text-3xl font-bold', color)}>
                            {value ?? <Skeleton className="h-9 w-16"/>}
                        </p>
                    </div>
                    <div className={cn('h-12 w-12 rounded-xl flex items-center justify-center', iconBg)}>
                        <Icon className="h-6 w-6 text-white"/>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default function Dashboard() {
    const {stats, statsAreLoading} = useAdminDashboard();

    const topStats = [
        {title: "O'quvchilar", value: stats?.totalStudents, icon: Users, color: 'text-primary', iconBg: 'bg-primary'},
        {title: 'Ustozlar', value: stats?.totalTeachers, icon: GraduationCap, color: 'text-emerald-600', iconBg: 'bg-emerald-500'},
        {title: 'Guruhlar', value: stats?.totalGroups, icon: UsersRound, color: 'text-violet-600', iconBg: 'bg-violet-500'},
        {title: 'Testlar', value: stats?.totalQuizzes, icon: FileQuestion, color: 'text-amber-600', iconBg: 'bg-amber-500'},
        {title: 'Kategoriyalar', value: stats?.totalCategories, icon: FolderTree, color: 'text-sky-600', iconBg: 'bg-sky-500'},
        {title: 'Savollar', value: stats?.totalQuestions, icon: HelpCircle, color: 'text-rose-600', iconBg: 'bg-rose-500'},
    ];

    return (
        <AdminLayout>
            <PageHeader
                title="Boshqaruv paneli"
                description="Webstar o'yin ilovasining umumiy ko'rinishi."
            />

            {/* Main stats */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                {topStats.map((s) => (
                    <StatCard key={s.title} {...s}/>
                ))}
            </div>

            {/* Activity row */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {/* Active students */}
                <Card className="shadow-card border-l-4 border-l-success">
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Faol o'quvchilar</p>
                                <p className="text-3xl font-bold text-success">
                                    {statsAreLoading
                                        ? <Skeleton className="h-9 w-16"/>
                                        : stats?.activeStudents
                                    }
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">bugun ≥5 test yechgan</p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center">
                                <Activity className="h-6 w-6 text-success"/>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Today attempts */}
                <Card className="shadow-card border-l-4 border-l-primary">
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Bugungi urinishlar</p>
                                <p className="text-3xl font-bold text-primary">
                                    {statsAreLoading
                                        ? <Skeleton className="h-9 w-16"/>
                                        : stats?.todayAttempts
                                    }
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">jami {stats?.totalAttempts ?? '...'} ta</p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Zap className="h-6 w-6 text-primary"/>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Active ratio */}
                <Card className="shadow-card border-l-4 border-l-amber-500">
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Faollik darajasi</p>
                                <p className="text-3xl font-bold text-amber-600">
                                    {statsAreLoading || !stats
                                        ? <Skeleton className="h-9 w-16"/>
                                        : stats.totalStudents > 0
                                            ? `${Math.round((stats.activeStudents / stats.totalStudents) * 100)}%`
                                            : '0%'
                                    }
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">faol / jami o'quvchilar</p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                                <TrendingUp className="h-6 w-6 text-amber-600"/>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Tables row */}
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                {/* Top students */}
                <Card className="shadow-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-base font-semibold">Top o'quvchilar</CardTitle>
                        <Trophy className="h-5 w-5 text-amber-500"/>
                    </CardHeader>
                    <CardContent>
                        {statsAreLoading ? (
                            <div className="space-y-2" role="status" aria-label="Top o'quvchilar yuklanmoqda">
                                {Array.from({length: 4}).map((_, index) => (
                                    <div key={index} className="flex items-center justify-between rounded-lg border p-3">
                                        <div className="flex items-center gap-3">
                                            <Skeleton className="h-7 w-7 rounded-full" />
                                            <Skeleton className="h-4 w-32" />
                                        </div>
                                        <Skeleton className="h-4 w-12" />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {stats?.topStudents.map((student, i) => (
                                    <div
                                        key={student._id}
                                        className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className={cn(
                                                'h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                                                i === 0 ? 'bg-amber-400 text-white' :
                                                i === 1 ? 'bg-slate-400 text-white' :
                                                i === 2 ? 'bg-orange-400 text-white' :
                                                'bg-muted text-muted-foreground'
                                            )}>
                                                {i + 1}
                                            </span>
                                            <p className="font-medium text-sm">{student.fullName}</p>
                                        </div>
                                        <div className="flex items-center gap-1 text-amber-600">
                                            <Trophy className="h-3.5 w-3.5"/>
                                            <span className="text-sm font-bold">{student.totalBall}</span>
                                        </div>
                                    </div>
                                ))}
                                {stats?.topStudents.length === 0 && (
                                    <p className="text-sm text-muted-foreground text-center py-4">
                                        Ma'lumot mavjud emas
                                    </p>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Recent attempts */}
                <Card className="shadow-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-base font-semibold">So'nggi urinishlar</CardTitle>
                        <BookOpen className="h-5 w-5 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        {statsAreLoading ? (
                            <div className="space-y-2" role="status" aria-label="Urinishlar yuklanmoqda">
                                {Array.from({length: 4}).map((_, index) => (
                                    <div key={index} className="flex items-center justify-between rounded-lg border p-3">
                                        <div className="min-w-0 flex-1 space-y-2">
                                            <Skeleton className="h-4 w-3/4" />
                                            <Skeleton className="h-3 w-1/2" />
                                        </div>
                                        <Skeleton className="ml-3 h-4 w-12" />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {stats?.recentAttempts.map((attempt) => (
                                    <div
                                        key={attempt._id}
                                        className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <p className="font-medium text-sm truncate">{attempt.quizTitle}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {attempt.studentId?.fullName ?? 'Noma\'lum'}
                                            </p>
                                        </div>
                                        <div className="text-right ml-3 shrink-0">
                                            <p className={cn(
                                                'text-sm font-bold',
                                                attempt.receivedBall > 0 ? 'text-success' : 'text-destructive'
                                            )}>
                                                {attempt.receivedBall > 0 ? '+' : ''}{attempt.receivedBall}
                                            </p>
                                            <p className="text-xs text-muted-foreground">{attempt.percent}%</p>
                                        </div>
                                    </div>
                                ))}
                                {stats?.recentAttempts.length === 0 && (
                                    <p className="text-sm text-muted-foreground text-center py-4">
                                        Hali urinishlar yo'q
                                    </p>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
