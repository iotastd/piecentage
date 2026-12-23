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
}

export function UserProfileActionsSection({
  ownProfile,
}: UserProfileActionsSectionProps) {
  const { userId } = useParams();

  return (
    <section id="section-user-profile-actions" className={styles.actions}>
      {ownProfile ? (
        <Button
          path={`/user/${userId}/edit`}
          label="Edit profile"
          className={cx(styles.action, styles.edit)}
        />
      ) : (
        <>
          <Button
            label="Add friend"
            variant="primary"
            className={cx(styles.action, styles.add)}
          />
          <MoreButton />
        </>
      )}
    </section>
  );
}

function MoreButton() {
  return (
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
        <DropdownItem>
            Accept friend
        </DropdownItem>
        <DropdownItem>
            Remove friend
        </DropdownItem>
        <DropdownSeparator />
        <DropdownDangerItem>
            Report user
        </DropdownDangerItem>
        <DropdownDangerItem>
            Block user
        </DropdownDangerItem>
      </DropdownContent>
    </Dropdown>
  );
}
