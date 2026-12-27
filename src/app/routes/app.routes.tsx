import type { RouteObject } from "react-router";

import { AppProvider } from "@providers";

import {
  GamePage,
  RoomJoinPage,
  GameLayout,
  LandingPage,
  InboxPage,
  UserProfileViewPage,
  UserProfileEditPage,
  UserProfileLayout,
  RoomLayout,
  RoomHostPage,
  RoomLobbyPage,
  LobbyLayout,
  RoomLobbySettingsPage,
  RoomLobbyResultPage,
  ErrorPage,
  UserSettingsLayout,
  UserSettingsAccountPage,
  UserSettingsPrivacyPage,
  UserSettingsSecurityPage,
  UserSettingsPrefrencesPage,
  UserSettingsSafteyPage,
  UserSettingsAccessibilityPage,
} from "@features";

import { AppLayout } from "@layouts";

import { authRoutes } from "./auth.routes";
import { MdArrowBack } from "react-icons/md";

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

      {
        element: <GameLayout />,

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
            element: <UserProfileViewPage />,
          },

          {
            path: "edit",
            element: <UserProfileEditPage />,
          },
          {
            path: "friends",
            element: (
              <ErrorPage
                code={401}
                message="Uh, so friends don't work."
                action={{
                  path: "../",
                  icon: MdArrowBack,
                  label: "Return to homepage",
                }}
              />
            ),
          },
        ],
      },
      {
        path: "/user/:userId/settings",
        element: <UserSettingsLayout />,
        children: [
          {
            index: true,
            element: <UserSettingsAccountPage />,
          },
          {
            path: "privacy",
            element: <UserSettingsPrivacyPage />,
          },
          {
            path: "security",
            element: <UserSettingsSecurityPage />,
          },
          {
            path: "prefrences",
            element: <UserSettingsPrefrencesPage />,
          },
          {
            path: "saftey",
            element: <UserSettingsSafteyPage />,
          },
          {
            path: "accessibility",
            element: <UserSettingsAccessibilityPage />,
          },
        ],
      },
      {
        path: "/premium",
        element: (
          <ErrorPage
            code={401}
            message="Premium is not implemented yet. lol im lazy"
            action={{
              path: "/",
              icon: MdArrowBack,
              label: "Return to homepage",
            }}
          />
        ),
      },
      authRoutes,
    ],
  },

  {
    path: "*",
    element: (
      <ErrorPage
        code={404}
        message="Page not found"
        action={{
          path: "/",
          icon: MdArrowBack,
          label: "Return to homepage",
        }}
      />
    ),
  },
];
