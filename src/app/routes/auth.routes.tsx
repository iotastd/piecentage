import { AuthForgotPasswordPage, AuthLoginPage, AuthRegisterPage, AuthResetPasswordPage, AuthVerifyEmailPage } from "@features";
import { AuthLayout } from "@features/auth/layouts";
import type { RouteObject } from "react-router";

export const authRoutes: RouteObject = {
    element: <AuthLayout />,
    children: [
        {
            path: "/login",
            element: <AuthLoginPage />
        },
        {
            path: "/register",
            element: <AuthRegisterPage />
        },
        {
            path: "/forgot-password",
            element: <AuthForgotPasswordPage />
        },
        {
            path: "/reset-password",
            element: <AuthResetPasswordPage />
        },
        {
            path: "/verify-email",
            element: <AuthVerifyEmailPage />
        }
    ]
}