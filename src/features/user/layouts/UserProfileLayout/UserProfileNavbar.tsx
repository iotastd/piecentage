import { MdNavigateBefore, MdOutlineSettings, MdSettings } from "react-icons/md";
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
      {ownProfile && (
        <Navigator
          to="settings"
          icons={[MdOutlineSettings, MdSettings]}
        />
      )}
    </Navbar>
  );
}
