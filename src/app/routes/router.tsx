import {
  createRootRoute,
  createRoute,
  createRouter,
  notFound,
  Outlet,
} from "@tanstack/react-router";

import { AppProvider } from "@providers";
import { AppLayout } from "@layouts";
import {
  AuthForgotPasswordPage,
  AuthLoginPage,
  AuthRegisterPage,
  AuthResetPasswordPage,
  AuthVerifyEmailPage,
  GameLayout,
  GamePage,
  LandingPage,
  LobbyLayout,
  RoomHostPage,
  RoomJoinPage,
  RoomLayout,
  RoomLobbyPage,
  RoomLobbyResultPage,
  RoomLobbySettingsPage,
  UserFriendsLayout,
  UserFriendsListPage,
  UserFriendsIncommingPage,
  UserFriendsOutgoingPage,
  UserSearchPage,
  UserProfileEditPage,
  UserProfileLayout,
  UserProfileViewPage,
  UserSettingsAccessibilityPage,
  UserSettingsAccountPage,
  UserSettingsLayout,
  UserSettingsPrefrencesPage,
  UserSettingsPrivacyPage,
  UserSettingsSafteyPage,
  UserSettingsSecurityPage,
  SuggestionsNewPage,
  SuggestionsListPage,
} from "@features";
import { AuthLayout } from "@features/auth/layouts";
import { AccessGate } from "@features/auth/components/AccessGate/AccessGate";
import { PremiumPage } from "@features/premium/page";
import { ModeratorLayout } from "@features/moderator/layouts/ModeratorLayout/ModeratorLayout";
import { ReviewSuggestedPuzzles } from "@features/moderator/pages/puzzles/page";
import { ReviewReportedUsers } from "@features/moderator/pages/users/page";

import { GuestOnly, OwnPage } from "./guards";
import { NotFound, RouteError, RoutePending } from "./RouteStates";

const rootRoute = createRootRoute({
  component: AppProvider,
  notFoundComponent: NotFound,
});

// A layout with no path of its own
function layout<const Id extends string>(id: Id, component: () => React.ReactNode) {
  return createRoute({
    getParentRoute: () => rootRoute,
    id,
    component,
  });
}

const appLayout = layout("app", AppLayout);
const roomLayout = layout("rooms", RoomLayout);
const lobbyLayout = layout("lobby", LobbyLayout);
const gameLayout = layout("game", GameLayout);
const authLayout = layout("auth", AuthLayout);

const moderatorLayout = createRoute({
  getParentRoute: () => appLayout,
  id: "moderator",
  component: () => (
    <AccessGate need="admin">
      <ModeratorLayout />
    </AccessGate>
  ),
});

const friendsLayout = createRoute({
  getParentRoute: () => appLayout,
  id: "friends",
  component: UserFriendsLayout,
});

// A malformed room code or username is simply a page that doesn't exist
const requireParam = (value: string, pattern: RegExp) => {
  if (!pattern.test(value)) {
    throw notFound();
  }
};

const ROOM = /^\d{6}$/;
const USERNAME = /^[a-z0-9_]{3,24}$/i;

const tokenSearch = (search: Record<string, unknown>): { token?: string } =>
  typeof search.token === "string" || typeof search.token === "number"
    ? { token: String(search.token) }
    : {};

const nextSearch = (search: Record<string, unknown>): { next?: string } =>
  typeof search.next === "string" ? { next: search.next } : {};

const userRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/user/$username",
  beforeLoad: ({ params }) => requireParam(params.username, USERNAME),
  component: Outlet,
  notFoundComponent: NotFound,
});

const profileLayout = createRoute({
  getParentRoute: () => userRoute,
  id: "profile",
  component: UserProfileLayout,
});

const settingsRoute = createRoute({
  getParentRoute: () => userRoute,
  path: "settings",
  component: () => (
    <OwnPage>
      <UserSettingsLayout />
    </OwnPage>
  ),
});

const friendsRoute = createRoute({
  getParentRoute: () => friendsLayout,
  path: "/user/$username/friends",
  beforeLoad: ({ params }) => requireParam(params.username, USERNAME),
  component: () => (
    <OwnPage>
      <Outlet />
    </OwnPage>
  ),
});

const setting = <const Path extends string>(
  path: Path,
  component: () => React.ReactNode,
) => createRoute({ getParentRoute: () => settingsRoute, path, component });

const lobbyPage = <const Path extends string>(
  path: Path,
  component: () => React.ReactNode,
) =>
  createRoute({
    getParentRoute: () => lobbyLayout,
    path,
    component,
  });

const routeTree = rootRoute.addChildren([
  appLayout.addChildren([
    createRoute({
      getParentRoute: () => appLayout,
      path: "/",
      component: LandingPage,
    }),
    createRoute({
      getParentRoute: () => appLayout,
      path: "/premium",
      component: PremiumPage,
    }),
    createRoute({
      getParentRoute: () => appLayout,
      path: "/suggestions",
      component: () => (
        <AccessGate need="member">
          <SuggestionsListPage />
        </AccessGate>
      ),
    }),
    createRoute({
      getParentRoute: () => appLayout,
      path: "/suggestions/new",
      component: () => (
        <AccessGate need="member">
          <SuggestionsNewPage />
        </AccessGate>
      ),
    }),
    moderatorLayout.addChildren([
      createRoute({
        getParentRoute: () => moderatorLayout,
        path: "/moderation",
        component: ReviewSuggestedPuzzles,
      }),
      createRoute({
        getParentRoute: () => moderatorLayout,
        path: "/moderation/users",
        component: ReviewReportedUsers,
      }),
    ]),

    friendsLayout.addChildren([
      createRoute({
        getParentRoute: () => friendsLayout,
        path: "/user/search",
        component: UserSearchPage,
      }),
      friendsRoute.addChildren([
        createRoute({
          getParentRoute: () => friendsRoute,
          path: "/",
          component: UserFriendsListPage,
        }),
        createRoute({
          getParentRoute: () => friendsRoute,
          path: "incomming",
          component: UserFriendsIncommingPage,
        }),
        createRoute({
          getParentRoute: () => friendsRoute,
          path: "outgoing",
          component: UserFriendsOutgoingPage,
        }),
      ]),
    ]),
  ]),

  roomLayout.addChildren([
    createRoute({
      getParentRoute: () => roomLayout,
      path: "/room/join",
      component: RoomJoinPage,
    }),
    createRoute({
      getParentRoute: () => roomLayout,
      path: "/room/host",
      component: () => (
        <AccessGate need="member">
          <RoomHostPage />
        </AccessGate>
      ),
    }),
  ]),

  lobbyLayout.addChildren([
    lobbyPage("/room/$roomId/lobby", RoomLobbyPage),
    lobbyPage("/room/$roomId/results", RoomLobbyResultPage),
    lobbyPage("/room/$roomId/settings", RoomLobbySettingsPage),
  ]),

  gameLayout.addChildren([
    createRoute({
      getParentRoute: () => gameLayout,
      path: "/daily",
      component: () => <GamePage mode="daily" />,
    }),
    createRoute({
      getParentRoute: () => gameLayout,
      path: "/solo",
      component: () => (
        <AccessGate need="premium">
          <GamePage mode="solo" />
        </AccessGate>
      ),
    }),
    createRoute({
      getParentRoute: () => gameLayout,
      path: "/room/$roomId",
      beforeLoad: ({ params }) => requireParam(params.roomId, ROOM),
      component: () => <GamePage mode="online" />,
    }),
  ]),

  userRoute.addChildren([
    profileLayout.addChildren([
      createRoute({
        getParentRoute: () => profileLayout,
        path: "/",
        component: UserProfileViewPage,
      }),
      createRoute({
        getParentRoute: () => profileLayout,
        path: "edit",
        component: () => (
          <OwnPage>
            <UserProfileEditPage />
          </OwnPage>
        ),
      }),
    ]),
    settingsRoute.addChildren([
      setting("/", UserSettingsAccountPage),
      setting("privacy", UserSettingsPrivacyPage),
      setting("security", UserSettingsSecurityPage),
      setting("prefrences", UserSettingsPrefrencesPage),
      setting("saftey", UserSettingsSafteyPage),
      setting("accessibility", UserSettingsAccessibilityPage),
    ]),
  ]),

  authLayout.addChildren([
    createRoute({
      getParentRoute: () => authLayout,
      path: "/login",
      validateSearch: nextSearch,
      component: () => (
        <GuestOnly>
          <AuthLoginPage />
        </GuestOnly>
      ),
    }),
    createRoute({
      getParentRoute: () => authLayout,
      path: "/register",
      component: () => (
        <GuestOnly>
          <AuthRegisterPage />
        </GuestOnly>
      ),
    }),
    createRoute({
      getParentRoute: () => authLayout,
      path: "/forgot-password",
      component: AuthForgotPasswordPage,
    }),
    createRoute({
      getParentRoute: () => authLayout,
      path: "/reset-password",
      validateSearch: tokenSearch,
      component: AuthResetPasswordPage,
    }),
    createRoute({
      getParentRoute: () => authLayout,
      path: "/verify-email",
      validateSearch: tokenSearch,
      component: AuthVerifyEmailPage,
    }),
  ]),
]);

export const router = createRouter({
  routeTree,
  defaultPendingComponent: RoutePending,
  defaultErrorComponent: RouteError,
  defaultNotFoundComponent: NotFound,
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
