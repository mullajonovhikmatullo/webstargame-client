export interface AdminTopStudent {
    _id: string;
    fullName: string;
    totalBall: number;
}

export interface AdminRecentAttempt {
    _id: string;
    quizTitle: string;
    studentId: { _id: string; fullName: string } | null;
    percent: number;
    receivedBall: number;
    createdAt: string;
}

export interface AdminDashboardStats {
    totalStudents: number;
    totalTeachers: number;
    totalGroups: number;
    totalQuizzes: number;
    totalCategories: number;
    totalQuestions: number;
    totalAttempts: number;
    todayAttempts: number;
    activeStudents: number;
    topStudents: AdminTopStudent[];
    recentAttempts: AdminRecentAttempt[];
}
