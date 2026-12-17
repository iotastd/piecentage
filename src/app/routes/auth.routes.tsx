import { AuthLoginPage, AuthRegisterPage } from "@features";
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
        }
    ]
}