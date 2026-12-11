import type { RouteObject } from "react-router";

export const authRoutes: RouteObject = {
    element: "AuthLayout",
    children: [
        {
            path: "/login",
            element: "UserAuthLoginPage"
        },
        {
            path: "/register",
            element: "UserAuthRegisterPage"
        }
    ]
}