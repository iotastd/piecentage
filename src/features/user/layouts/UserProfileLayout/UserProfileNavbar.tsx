import { MdNavigateBefore, MdOutlineSettings, MdSettings, MdWarning } from "react-icons/md";
import { Navbar, Navigator } from "@components";
import { useMatch, useParams } from "react-router";
import { useProfile } from "@features/user/hooks";
import { useAuth } from "@hooks";

export function UserProfileNavbar() {
  const match = useMatch("/user/:userId/edit");
  const { userId = "" } = useParams();
  const { user } = useAuth();
  const profile = useProfile(userId);
  const data = profile.data;
  const ownProfile = data?.id === user.id;

  return (
    <Navbar>
      <Navigator
        to={match ? `/user/${userId}` : "/"}
        label="Back"
        title="Homepage"
        icons={[MdNavigateBefore, MdNavigateBefore]}
        lead
      />
      {match && (
        <>
          <Navigator
            lead
            label="This page is under construction!"
          />
          <Navigator
            icons={[MdWarning]}
            title="Expect bugs and improper UI"
          />
        </>
      )}
      {!match && ownProfile && (
        <Navigator
          to="settings"
          icons={[MdOutlineSettings, MdSettings]}
        />
      )}
    </Navbar>
  );
}
