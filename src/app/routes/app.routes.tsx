import type { RouteObject } from "react-router";
import { authRoutes } from "./auth.routes";
import { AppProvider } from "@providers";
import { GamePage, GameLayout, LandingPage } from "@features";
import { AppLayout } from "@layouts";

export const appRoutes: RouteObject[] = [
    {
        path: "/",
        element: <AppProvider />,
        children: [
            {
                path: "/",
                element: <AppLayout />,
                children: [
                    {
                        index: true,
                        element: <LandingPage />
                    },
                ],
            },
            {
                element: <GameLayout />,
                children: [
                    {
                        path: "/daily",
                        element: <GamePage mode="daily" />
                    },
                    {
                        path: "/solo",
                        element: <GamePage mode="solo" />
                    },
                ]
            },
            authRoutes,
        ]
    },
    {
        path: "*",
        element: "Error404Page"
    }
];