import type { RouteObject } from "react-router";
import { authRoutes } from "./auth.routes";
import { AppProvider } from "@providers";

export const appRoutes: RouteObject[] = [
    {
        path: "/",
        element: <AppProvider />,
        children: [
            {
                index: true,
                element: "LandingPage"
            },
            {
                path: "/daily",
                element: "PlayDailyPage"
            },
            authRoutes,
        ]
    },
    {
        path: "*",
        element: "Error404Page"
    }
];