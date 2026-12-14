import { redirect, type RouteObject } from "react-router";
import { authRoutes } from "./auth.routes";
import { AppProvider } from "@providers";
import { GamePage, GameLayout, LandingPage, InboxPage, UserProfilePage } from "@features";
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
                    {
                        path: "/inbox",
                        element: <InboxPage />
                    },
                    {
                        path: ":username",
                        loader: ({ params }) => {
                            if (!params.username?.startsWith("@")) {
                                return redirect("/");
                            }

                            return params.username.slice(1);
                        },
                        element: <UserProfilePage />,
                    }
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