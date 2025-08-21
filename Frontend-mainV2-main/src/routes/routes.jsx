import { lazy } from "react";

export const Home = lazy(() => import("../pages/home/home.jsx"));  
export const Registration = lazy(() => import("../pages/auth/reg/reg.jsx"));  
export const Login = lazy(() => import("../pages/auth/login/login.jsx"));  
export const Profile = lazy(() => import("../pages/profile/profile.jsx"));  
export const PageQuiz = lazy(() => import("../pages/quiz/quiz.jsx"));  
export const CourseAdd = lazy(() => import("../pages/course/course.jsx"));  
export const PurchasePage = lazy(() => import("../pages/purchase/purchase.jsx"));  
export const CourseById = lazy(() => import("../pages/courses-by-id/courses-by-id.jsx"));  
export const CategoryById = lazy(() => import("../pages/category_pages/category_page.jsx"));
export const BeTeacher=lazy(()=>import("../pages/teacher/teacher.jsx"))
export const HelpPage=lazy(()=>import(("../pages/help_page/help_page.jsx")))