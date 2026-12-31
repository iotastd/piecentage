import { MdNavigateBefore } from "react-icons/md";

import { Navbar, Navigator } from "@components";

export function RoomNavbar() {
  return (
    <Navbar>
      <Navigator
        to="/"
        label="Back"
        title="Homepage"
        icons={[MdNavigateBefore]}
      />
    </Navbar>
  );
}
