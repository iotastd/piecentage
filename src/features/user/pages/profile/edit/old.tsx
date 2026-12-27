import { useEffect } from "react";
import { Navigate, useParams } from "react-router";
import { PageHeader, PageSection } from "@components";
import { useAuth } from "@hooks";
import { DataControls, ProfileForm, SecurityForms, SessionsList } from "@features/user/components";

export function UserProfileEditPage() {
  const { userId = "" } = useParams();
  const { user } = useAuth();

  useEffect(() => {
    document.title = "Piecentage - Edit profile";
  }, []);

  // Only the owner can edit a profile
  if (userId !== user.id) {
    return (
      <Navigate
        to={`/user/${userId}`}
        replace
      />
    );
  }

  return (
    <main
      id="page-user-profile-view-edit"
      className="page"
    >
      <PageHeader
        align="left"
        title="Edit profile"
        subtitle={user.isGuest ? "Guest account" : `@${user.username}`}
      />
      <PageSection
        id="section-profile"
        title="Profile"
      >
        <ProfileForm user={user} />
      </PageSection>
      {!user.isGuest && (
        <PageSection
          id="section-security"
          title="Email and password"
        >
          <SecurityForms user={user} />
        </PageSection>
      )}
      <PageSection
        id="section-sessions"
        title="Devices"
      >
        <SessionsList />
      </PageSection>
      <PageSection
        id="section-data"
        title="Your data"
      >
        <DataControls user={user} />
      </PageSection>
    </main>
  );
}
