import { useParams } from "react-router";
import { MdArrowBack } from "react-icons/md";

import { useAuth, useTitle } from "@hooks";
import { useProfile } from "@features/user/hooks";
import { ErrorPage } from "@features/error/page";

import { UserProfileHeaderSection } from "./sections/UserProfileHeaderSection";
import { UserProfileActionsSection } from "./sections/UserProfileActionsSection";
import { UserProfileStatsSection } from "./sections/UserProfileStatsSection";

export function UserProfileViewPage() {
  const { userId = "" } = useParams();
  const { user } = useAuth();
  const profile = useProfile(userId);
  const isGuest = profile.data?.isGuest ?? true;
  const data = profile.data;
  const ownProfile = data?.id === user.id;

  useTitle(`Piecentage - ${data?.displayName ?? "Profile"}`, [data]);

  return profile?.isError ? (
    <ErrorPage
      code={401}
      message="This user does not exist"
      action={{ icon: MdArrowBack, label: "Return to homepage", path: "/" }}
    />
  ) : (
    <main
      id="page-user-profile-view"
      className="page"
    >
      <UserProfileHeaderSection
        isGuest={isGuest}
        avatarColor={data?.avatarColor}
        displayName={data?.displayName}
        username={data?.username}
        bio={data?.bio}
      />
      <UserProfileActionsSection
        isGuest={isGuest}
        ownProfile={ownProfile}
      />
      {(!data || isGuest || !user.preferences.publicStats) ?? (
        <UserProfileStatsSection data={data} />
      )}
    </main>
  );
}
