import { Question } from '@/features';

export interface QuizRule {
    minPercent: number;
    maxPercent: number;
    score: number;
    badge: string;
    stars: number;
    _id?: string;
}

export interface QuizCategory {
    _id: string;
    title: string;
    image?: string;
}

export interface Quiz {
    _id: string;
    categoryId: QuizCategory;
    title: string;
    description: string;
    questionCount: number;
    quizTime: string;
    maxBall: number;
    maxStars: number;
    order: number;
    rule: QuizRule[];
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface QuizDetail {
    quiz: Quiz;
    questions: Question[];
}

export interface StudentQuiz {
    _id: string;
    title: string;
    description: string;
    questionCount: number;
    quizTime: string;
    maxBall: number;
    maxStars: number;
    order: number;
    isLocked: boolean;
    status: 'available' | 'completed' | 'locked';
    bestScore: number;
    bestStars: number;
    category?: {
        _id: string;
        title: string;
        image?: string;
    };
}

export interface StartQuizChoice {
    index: number;
    text: string;
}

export interface StartQuizQuestion {
    _id: string;
    question: string;
    choices: StartQuizChoice[];
}

export interface StartQuizResponse {
    quiz: Quiz;
    questions: StartQuizQuestion[];
    startedAt: string;
}

export interface QuizAnswer {
    questionId: string;
    selectedIndices: number[];
}

export interface SubmitQuizRequest {
    answers: QuizAnswer[];
    startedAt: string;
}

export interface SubmitQuizResult {
    quizHistoryId: string;
    correctCount: number;
    totalQuestions: number;
    percent: number;
    receivedStars: number;
    receivedBall: number;
    bonusBall: number;
    isPassed: boolean;
}

export interface QuizHistoryItem {
    _id: string;
    quizId: string;
    quizTitle: string;
    startedAt: string;
    endedAt: string;
    totalQuestions: number;
    correctCount: number;
    percent: number;
    receivedStars: number;
    receivedBall: number;
    createdAt: string;
}

export interface DashboardStats {
    totalBall: number;
    rank: number;
    totalAttempts: number;
    quizzesCompleted: number;
    totalQuizzes: number;
    totalStars: number;
    maxPossibleStars: number;
    todayAttempts: number;
    recentHistory: QuizHistoryItem[];
}

export interface QuizHistoryResponse {
    history: QuizHistoryItem[];
    total: number;
    page: number;
    totalPages: number;
}

export interface QuizCreateRequest {
    categoryId: string;
    title: string;
    description: string;
    questionCount: number;
    quizTime: string;
    maxBall: number;
    maxStars: number;
    order: number;
    rule: QuizRule[];
}

export interface QuizModifyRequest {
    categoryId?: string;
    title?: string;
    description?: string;
    questionCount?: number;
    quizTime?: string;
    maxBall?: number;
    maxStars?: number;
    order?: number;
    rule?: QuizRule[];
    isActive?: boolean;
}
