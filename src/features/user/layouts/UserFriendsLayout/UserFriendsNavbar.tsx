import { Navbar, Navigator } from "@components";
import { useAuth } from "@hooks";

export function UserFriendsNavbar() {
  const { user } = useAuth();
  const baseURL = `/user/${user.username}/friends`;

  return (
    <Navbar
      role="tablist"
      centered
    >
      <Navigator
        to={baseURL}
        label="Friends"
      />
      <Navigator
        to={baseURL + "/incomming"}
        label="Incomming"
      />
      <Navigator
        to={baseURL + "/outgoing"}
        label="Outgoing"
      />
      <Navigator
        to="/user/search"
        label="Search user"
      />
    </Navbar>
  );
}
