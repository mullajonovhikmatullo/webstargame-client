import {Card, CardContent, CardHeader, CardTitle} from "@/features/student/components/ui/card.tsx";
import {Crown, Star, Trophy, Medal} from "lucide-react";
import {cn} from "@/features/student/lib/utils.ts";
import {useLeaderboard} from "@/features/student/pages/leaderboard/hooks/useLeaderboard.tsx";
import {useMyRank} from "@/features/student/pages/leaderboard/hooks/useMyRank.tsx";
import {useAuthContext} from "@/app/providers/AuthProvider.tsx";
import {Leaderboard as LeaderboardEntry} from "@/features/types/leaderboard.type.ts";
import {LeaderboardSkeleton} from "@/components/common/LoadingSkeletons";
import {Skeleton} from "@/components/ui/skeleton";

const getRankStyle = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-r from-gold/20 to-gold/5 border-gold/30";
    if (rank === 2) return "bg-gradient-to-r from-silver/20 to-silver/5 border-silver/30";
    if (rank === 3) return "bg-gradient-to-r from-bronze/20 to-bronze/5 border-bronze/30";
    return "hover:bg-accent/30";
};

const getAvatarStyle = (rank: number) => {
    if (rank === 1) return "bg-gradient-gold shadow-gold";
    if (rank === 2) return "bg-silver";
    if (rank === 3) return "bg-bronze";
    return "bg-gradient-primary";
};

const getRankBadge = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-gold fill-gold"/>;
    if (rank === 2) return <Medal className="h-5 w-5 text-silver"/>;
    if (rank === 3) return <Medal className="h-5 w-5 text-bronze"/>;
    return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
};

function PodiumCard({entry, size}: { entry: LeaderboardEntry; size: 'lg' | 'md' | 'sm' }) {
    const avatarSize = size === 'lg' ? 'w-20 h-20' : size === 'md' ? 'w-16 h-16' : 'w-14 h-14';
    const textSize = size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-2xl' : 'text-xl';
    const nameSize = size === 'lg' ? 'text-xl font-bold' : 'text-lg font-bold';
    const marginTop = size === 'md' ? 'mt-6' : size === 'sm' ? 'mt-10' : '';
    const cardStyle =
        entry.rank === 1
            ? 'shadow-gold bg-gradient-to-b from-gold/20 to-card border-gold/30'
            : entry.rank === 2
                ? 'bg-gradient-to-b from-silver/10 to-card border-silver/30'
                : 'bg-gradient-to-b from-bronze/10 to-card border-bronze/30';

    const label = entry.rank === 1 ? '1st' : entry.rank === 2 ? '2nd' : '3rd';
    const labelStyle =
        entry.rank === 1
            ? 'bg-gradient-gold text-gold-foreground'
            : entry.rank === 2
                ? 'bg-silver text-card'
                : 'bg-bronze text-card';

    return (
        <Card className={cn(cardStyle, marginTop)}>
            <CardContent className="pt-6 text-center">
                {entry.rank === 1 && (
                    <Crown className="h-7 w-7 text-gold mx-auto mb-2 animate-bounce-soft"/>
                )}
                <div className="relative inline-block mb-3">
                    <div className={cn(
                        "rounded-full flex items-center justify-center mx-auto",
                        avatarSize,
                        getAvatarStyle(entry.rank)
                    )}>
                        <span className={cn("font-bold text-primary-foreground", textSize)}>
                            {(entry.fullName ?? '').charAt(0).toUpperCase()}
                        </span>
                    </div>
                    <div className={cn(
                        "absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap",
                        labelStyle
                    )}>
                        {label}
                    </div>
                </div>
                <h3 className={cn("mt-4 truncate max-w-[100px] mx-auto", nameSize)}>
                    {entry.fullName}
                </h3>
                <div className="flex items-center justify-center gap-1 mt-1">
                    <Star className="h-4 w-4 text-gold fill-gold"/>
                    <span className="font-bold">{Number(entry.totalBall ?? 0).toLocaleString()} ball</span>
                </div>
            </CardContent>
        </Card>
    );
}

const Leaderboard = () => {
    const {entries, isLoading, isFetchingNextPage, bottomRef, top3} = useLeaderboard();
    const {rank, total, percentile, isLoading: rankIsLoading} = useMyRank();
    const {currentUser} = useAuthContext();

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
                        <Trophy className="h-8 w-8 text-gold"/>
                        Leaderboard
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Eng ko'p ball to'plagan talabalar
                    </p>
                </div>

                {/* My rank badge */}
                {rankIsLoading ? (
                    <div className="flex items-center gap-3 rounded-xl border bg-card px-5 py-3 shadow-md">
                        <Skeleton className="h-5 w-5 rounded-full" />
                        <div className="space-y-2">
                            <Skeleton className="h-3 w-20" />
                            <Skeleton className="h-5 w-28" />
                        </div>
                    </div>
                ) : rank && (
                    <div className="flex items-center gap-3 bg-card border rounded-xl px-5 py-3 shadow-md">
                        <Trophy className="h-5 w-5 text-gold shrink-0"/>
                        <div>
                            <p className="text-xs text-muted-foreground">Mening o'rnim</p>
                            <p className="font-bold text-lg leading-none">
                                #{rank}
                                <span className="text-xs text-muted-foreground font-normal ml-1">
                                    / {total}
                                </span>
                            </p>
                        </div>
                        {percentile !== undefined && (
                            <div className="border-l pl-3">
                                <p className="text-xs text-muted-foreground">Percentile</p>
                                <p className="font-bold text-primary">{percentile}%</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {isLoading ? (
                <LeaderboardSkeleton />
            ) : (
                <>
                    {/* Top 3 Podium */}
                    {top3.length === 3 && (
                        <div className="grid grid-cols-3 gap-4">
                            <PodiumCard entry={top3[1]} size="md"/>
                            <PodiumCard entry={top3[0]} size="lg"/>
                            <PodiumCard entry={top3[2]} size="sm"/>
                        </div>
                    )}

                    {/* Full list */}
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle>Barcha o'rinlar</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-border">
                                {entries.map((entry) => {
                                    const isMe = entry.studentId.toString() === currentUser?._id;
                                    return (
                                        <div
                                            key={entry.studentId.toString()}
                                            className={cn(
                                                "flex items-center gap-4 p-4 transition-colors border-l-2",
                                                getRankStyle(entry.rank),
                                                isMe
                                                    ? "border-l-primary bg-primary/5"
                                                    : "border-l-transparent"
                                            )}
                                        >
                                            {/* Rank */}
                                            <div className="w-8 flex justify-center shrink-0">
                                                {getRankBadge(entry.rank)}
                                            </div>

                                            {/* Avatar */}
                                            <div className={cn(
                                                "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                                                getAvatarStyle(entry.rank)
                                            )}>
                                                <span className="text-sm font-bold text-primary-foreground">
                                                    {(entry.fullName ?? '').charAt(0).toUpperCase()}
                                                </span>
                                            </div>

                                            {/* Name */}
                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold truncate">
                                                    {entry.fullName ?? 'Noma\'lum'}
                                                    {isMe && (
                                                        <span className="ml-2 text-xs text-primary font-normal">
                                                            (Siz)
                                                        </span>
                                                    )}
                                                </p>
                                                <p className="text-xs text-muted-foreground truncate">
                                                    {entry.email}
                                                </p>
                                            </div>

                                            {/* Ball */}
                                            <div className="flex items-center gap-1 shrink-0">
                                                <Star className="h-4 w-4 text-gold fill-gold"/>
                                                <span className="font-bold">
                                                    {Number(entry.totalBall ?? 0).toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Scroll sentinel */}
                            <div ref={bottomRef} className="py-4 flex justify-center">
                                {isFetchingNextPage && (
                                    <Skeleton className="h-5 w-20" />
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </>
            )}
        </div>
    );
};

export default Leaderboard;
