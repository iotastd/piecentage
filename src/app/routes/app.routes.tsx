import { redirect, type RouteObject } from "react-router";

import { AppProvider } from "@providers";
import {
    GamePage,
    RoomJoinPage,
    GameLayout,
    LandingPage,
    InboxPage,
    UserProfilePage,
    UserProfileLayout,
    RoomLayout,
    RoomHostPage,
    RoomLobbyPage,
    LobbyLayout,
    RoomLobbySettingsPage,
    RoomLobbyResultPage
} from "@features";
import { AppLayout } from "@layouts";

import { authRoutes } from "./auth.routes";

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
                path: "/room",
                element: <RoomLayout />,
                children: [
                    {
                        path: "/room/join",
                        element: <RoomJoinPage />
                    },
                    {
                        path: "/room/host",
                        element: <RoomHostPage />
                    },
                ]
            },
            {
                path: "/room/:roomId",
                element: <LobbyLayout />,
                children: [
                    {
                        path: "/room/:roomId/lobby",
                        element: <RoomLobbyPage />
                    },
                    {
                        path: "/room/:roomId/result",
                        element: <RoomLobbyResultPage />
                    },
                    {
                        path: "/room/:roomId/settings",
                        element: <RoomLobbySettingsPage />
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
                    {
                        path: "/room/:roomId",
                        element: <GamePage mode="online" />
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