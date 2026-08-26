import {RouteObject, Outlet} from "react-router-dom";
import Dashboard from "@/features/admin/pages/Dashboard";

// Categories
import {CategoryListPage, CategoryModifyPage, CategoryRegisterPage} from "@/features/admin/pages/categories";

// Quizzes
import {QuizListPage, QuizModifyPage, QuizRegisterPage, QuizDetailPage} from "@/features/admin/pages/quizzes";

// Questions
import {QuestionListPage, QuestionModifyPage, QuestionRegisterPage} from "@/features/admin/pages/questions";

// Users
import {UserListPage, UserModifyPage, UserRegisterPage} from "@/features/admin/pages/students";

// Teachers
import {TeacherListPage, TeacherModifyPage, TeacherRegisterPage} from "@/features/admin/pages/teachers";

// Groups
import {GroupListPage, GroupModifyPage, GroupRegisterPage} from "@/features/admin/pages/groups";

export const adminRouter: RouteObject = {
    path: "/admin",
    element: <Outlet/>,
    children: [
        {
            index: true,
            element: <Dashboard/>,
        },

        {
            path: "categories",
            children: [
                {index: true, element: <CategoryListPage/>},
                {path: "register", element: <CategoryRegisterPage/>},
                {path: "modify/:categoryId", element: <CategoryModifyPage/>},
            ],
        },

        {
            path: "quizzes",
            children: [
                {index: true, element: <QuizListPage/>},
                {path: "register", element: <QuizRegisterPage/>},
                {path: "modify/:quizId", element: <QuizModifyPage/>},
                {path: "detail/:quizId", element: <QuizDetailPage/>},
            ],
        },

        {
            path: "categories/questions",
            children: [
                {index: true, element: <QuestionListPage/>},
                {path: ":categoryId", element: <QuestionListPage/>},
                {path: ":categoryId/register", element: <QuestionRegisterPage/>},
                {path: ":categoryId/modify/:questionId", element: <QuestionModifyPage/>},
            ],
        },

        {
            path: "users",
            children: [
                {index: true, element: <UserListPage/>},
                {path: "register", element: <UserRegisterPage/>},
                {path: "modify/:userId", element: <UserModifyPage/>},
            ],
        },

        {
            path: "teachers",
            children: [
                {index: true, element: <TeacherListPage/>},
                {path: "register", element: <TeacherRegisterPage/>},
                {path: "modify/:teacherId", element: <TeacherModifyPage/>},
            ],
        },

        {
            path: "groups",
            children: [
                {index: true, element: <GroupListPage/>},
                {path: "register", element: <GroupRegisterPage/>},
                {path: "modify/:groupId", element: <GroupModifyPage/>},
            ],
        },
    ],
};
