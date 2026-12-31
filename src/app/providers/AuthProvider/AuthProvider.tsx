import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { MdRefresh } from "react-icons/md";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { AuthContext } from "@contexts";
import { ConfirmDialog } from "@components";
import { setSessionLostHandler } from "@services";
import { playSliderTick, setHapticsEnabled, setSoundEnabled } from "@utils";
import { meKey } from "@features/auth/hooks";
import { isMember, resetSession, setMember } from "@features/auth/utils";
import { ErrorPage } from "@features";
import type { DefaultProviderProps } from "@types";
import type { Action } from "@features/error/types";

import { bootstrap } from "./AuthProvider.utils";

export function AuthProvider({ children }: DefaultProviderProps) {
  const client = useQueryClient();
  const navigate = useNavigate();
  const [ended, setEnded] = useState(false);

  const me = useQuery({
    queryKey: meKey,
    queryFn: bootstrap,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
  });

  // A member is asked to sign in again; a guest simply gets a new guest session
  useEffect(
    () =>
      void setSessionLostHandler(() => {
        if (isMember()) {
          setEnded(true);
        } else {
          void resetSession(client);
        }
      }),
    [client],
  );

  const motion = me.data?.preferences.motion;
  const colorBlind = me.data?.preferences.colorBlind;
  useEffect(() => {
    document.documentElement.dataset.colorBlind = String(!!colorBlind);
  }, [colorBlind]);
  useEffect(() => {
    document.documentElement.dataset.motion = motion ?? "system";
  }, [motion]);
  useEffect(() => me.data && setMember(!me.data.isGuest), [me.data]);

  const sound = me.data?.preferences.sound ?? true;
  const haptics = me.data?.preferences.haptics ?? false;
  useEffect(() => setSoundEnabled(sound), [sound]);
  useEffect(() => setHapticsEnabled(haptics), [haptics]);

  // One listener gives every control the same click sound
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest("button, a, [role='switch']")) {
        playSliderTick();
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const user = me.data;
  const value = useMemo(
    () =>
      user
        ? {
            user,
            isGuest: user.isGuest,
            refresh: () => client.invalidateQueries({ queryKey: meKey }),
          }
        : null,
    [user, client],
  );

  function leaveSession(signIn: boolean) {
    setEnded(false);
    setMember(false);
    void resetSession(client);

    if (signIn) {
      navigate({ to: "/login" });
    }
  }

  const sessionDialog = (
    <ConfirmDialog
      open={ended || (me.isError && isMember())}
      onOpenChange={(open) => {
        if (!open) {
          leaveSession(false);
        }
      }}
      title="Your session ended!"
      description="Please login again to keep going, or carry on as a guest."
      confirmLabel="Login"
      cancelLabel="Play as guest"
      onConfirm={() => leaveSession(true)}
    />
  );

  if (me.isPending) {
    return (
      <div
        className="page"
        aria-busy="true"
        aria-label="Loading"
      />
    );
  }

  const refreshAction: Action = {
    icon: MdRefresh,
    label: "Try again",
    variant: "primary",
    onClick: () => void me.refetch(),
  };

  if (!value) {
    return isMember() ? (
      <>
        <ErrorPage
          code={401}
          message={"Your session has expired."}
          action={refreshAction}
        />
        {sessionDialog}
      </>
    ) : (
      <ErrorPage
        code={503}
        message={"Server unavailable at the moment."}
        action={refreshAction}
      />
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
      {sessionDialog}
    </AuthContext.Provider>
  );
}
