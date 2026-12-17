import { redirect, type RouteObject } from "react-router";
import { authRoutes } from "./auth.routes";
import { AppProvider } from "@providers";
import { GamePage, PartyPage, GameLayout, LandingPage, InboxPage, UserProfilePage, UserProfileLayout, PartyLayout } from "@features";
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
                ],
            },
            {
                path: "/party",
                element: <PartyLayout />,
                children: [
                    {
                        path: "/party",
                        element: <PartyPage />
                    },
                ]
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
            {
                path: ":username",
                loader: ({ params }) => {
                    if (!params.username?.startsWith("@")) {
                        return redirect("/");
                    }

                    return params.username.slice(1);
                },
                element: <UserProfileLayout />,
                children: [
                    {
                        index: true,
                        element: <UserProfilePage />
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