import type { RouteObject } from "react-router";

import { AppProvider } from "@providers";

import {
    GamePage,
    RoomJoinPage,
    GameLayout,
    LandingPage,
    InboxPage,
    UserProfilePage,
    UserEditPage,
    UserProfileLayout,
    RoomLayout,
    RoomHostPage,
    RoomLobbyPage,
    LobbyLayout,
    RoomLobbySettingsPage,
    RoomLobbyResultPage,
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
                        element: <LandingPage />,
                    },

                    {
                        path: "/inbox",
                        element: <InboxPage />,
                    },
                ],
            },

            {
                path: "/room",
                element: <RoomLayout />,

                children: [
                    {
                        path: "/room/join",
                        element: <RoomJoinPage />,
                    },

                    {
                        path: "/room/host",
                        element: <RoomHostPage />,
                    },
                ],
            },

            {
                element: <LobbyLayout />,

                children: [
                    {
                        path: "/room/:roomId/lobby",
                        element: <RoomLobbyPage />,
                    },

                    {
                        path: "/room/:roomId/result",
                        element: <RoomLobbyResultPage />,
                    },

                    {
                        path: "/room/:roomId/settings",
                        element: <RoomLobbySettingsPage />,
                    },
                ],
            },

            {                element: <GameLayout />,

                children: [
                    {
                        path: "/daily",
                        element: <GamePage mode="daily" />,
                    },

                    {
                        path: "/solo",
                        element: <GamePage mode="solo" />,
                    },

                    {
                        path: "/room/:roomId",
                        element: <GamePage mode="online" />,
                    },
                ],
            },

            {
                path: "/user/:userId",
                element: <UserProfileLayout />,

                children: [
                    {
                        index: true,
                        element: <UserProfilePage />,
                    },

                    {
                        path: "edit",
                        element: <UserEditPage />,
                    },
                ],
            },

            authRoutes,
        ],
    },

    {
        path: "*",
        element: "Error404Page",
    },
];
