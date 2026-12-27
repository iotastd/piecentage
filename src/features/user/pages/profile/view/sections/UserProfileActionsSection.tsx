import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownDangerItem,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "@components";
import styles from "./sections.module.css";
import { cx } from "@utils";
import { MdMoreVert } from "react-icons/md";
import { useParams } from "react-router";

interface UserProfileActionsSectionProps {
  ownProfile: boolean;
  isGuest: boolean;
}

export function UserProfileActionsSection({
  ownProfile,
  isGuest = true,
}: UserProfileActionsSectionProps) {
  const { userId } = useParams();

  return (
    <section
      id="section-user-profile-actions"
      className={styles.actions}
    >
      {ownProfile ? (
        <Button
          path={`/user/${userId}/edit`}
          label="Edit profile"
          className={cx(styles.action, styles.edit)}
        />
      ) : (
        <>
          {isGuest ?? (
            <Button
              label="Add friend"
              variant="primary"
              className={cx(styles.action, styles.add)}
            />
          )}
          <MoreButton expanded={isGuest} />
        </>
      )}
    </section>
  );
}

function MoreButton({ expanded }: { expanded: boolean }) {
  return expanded ? (
    <>
      <Button label="Report" />
      <Button label="Block" />
    </>
  ) : (
    <Dropdown>
      <DropdownTrigger
        render={
          <Button
            icon={MdMoreVert}
            className={cx(styles.action, styles.more)}
          />
        }
      />
      <DropdownContent>
        <DropdownItem>Report user</DropdownItem>
        <DropdownSeparator />
        <DropdownDangerItem>Block user</DropdownDangerItem>
      </DropdownContent>
    </Dropdown>
  );
}
