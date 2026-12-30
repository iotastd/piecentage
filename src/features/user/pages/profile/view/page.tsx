import { useEffect } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import { MdArrowBack } from "react-icons/md";

import { Skeleton } from "@components";
import { useTitle } from "@hooks";
import { ApiClientError } from "@services";
import { useProfile } from "@features/user/hooks";
import { userPath } from "@features/user/utils";
import { ErrorPage } from "@features/error/page";

import { UserProfileHeaderSection } from "./sections/UserProfileHeaderSection";
import { UserProfileActionsSection } from "./sections/UserProfileActionsSection";
import { UserProfileStatsSection } from "./sections/UserProfileStatsSection";

export function UserProfileViewPage() {
  const { username = "" } = useParams({ strict: false });
  const navigate = useNavigate();
  const profile = useProfile(username);
  const data = profile.data;

  useTitle(`Piecentage - ${data?.displayName ?? "Profile"}`);

  // An old name still finds the person ani show the address they use now
  useEffect(() => {
    if (data && data.username !== username.toLowerCase()) {
      void navigate({ to: userPath(data.username), replace: true });
    }
  }, [data, username, navigate]);

  if (profile.isError) {
    const missing =
      profile.error instanceof ApiClientError &&
      [404, 422].includes(profile.error.status);

    return (
      <ErrorPage
        code={missing ? 404 : 503}
        message={
          missing ? "This user does not exist" : "The profile couldn't be loaded"
        }
        action={
          missing
            ? { icon: MdArrowBack, label: "Return to homepage", path: "/" }
            : { label: "Try again", onClick: () => void profile.refetch() }
        }
      />
    );
  }

  return (
    <main
      id="page-user-profile-view"
      className="page"
    >
      {data ? (
        <>
          <UserProfileHeaderSection
            isGuest={data.isGuest}
            avatar={data}
            displayName={data.displayName}
            username={data.username}
          />
          <UserProfileActionsSection profile={data} />
          {data.stats && !data.isGuest && (
            <UserProfileStatsSection stats={data.stats} />
          )}
        </>
      ) : (
        <Skeleton
          rows={4}
          height={8}
        />
      )}
    </main>
  );
}
