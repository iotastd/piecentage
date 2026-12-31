import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { MdArrowForward, MdMoreVert } from "react-icons/md";

import {
  Button,
  ConfirmDialog,
  Dropdown,
  DropdownContent,
  DropdownDangerItem,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "@components";
import { useAuth } from "@hooks";
import { cx } from "@utils";
import type { PublicProfile } from "@types";
import { ReportDialog } from "@features/user/pages/friends/components/ReportDialog";
import { useSocialAction, type SocialAction } from "@features/user/hooks";
import { userPath } from "@features/user/utils";

import styles from "./sections.module.css";

const PRIMARY: Partial<Record<PublicProfile["relationship"], [string, SocialAction]>> =
  {
    none: ["Add friend", "request"],
    requested: ["Cancel request", "cancel"],
    incoming: ["Accept request", "accept"],
    blocked: ["Unblock", "unblock"],
  };

export function UserProfileActionsSection({ profile }: { profile: PublicProfile }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const action = useSocialAction();
  const [dialog, setDialog] = useState<"report" | "block" | null>(null);
  const { relationship } = profile;
  const run = (name: SocialAction) =>
    action.mutate({ action: name, userId: profile.id });
  const primary = PRIMARY[relationship];

  // now, obviously guests have nothing to do on someone else's page but look so the guests' own pages can't be edited
  if (user.isGuest) {
    return relationship === "self" ? (
      <div className={styles.guestContainer}>
        <h1 className={styles.guestTitle}>No stats for you</h1>
        <Button
          label="Create an account"
          onClick={() => void navigate({ to: "/register" })}
          icon={MdArrowForward}
          iconPosition="right"
          className={styles.guestButton}
        />
      </div>
    ) : null;
  }

  return (
    <section
      id="section-user-profile-actions"
      className={styles.actions}
    >
      {relationship === "self" ? (
        <Button
          path={userPath(profile.username, "edit")}
          label="Edit profile"
          className={cx(styles.action, styles.edit)}
        />
      ) : (
        !profile.isGuest && (
          <>
            {primary && (
              <Button
                label={primary[0]}
                variant="primary"
                disabled={action.isPending}
                onClick={() => run(primary[1])}
                className={cx(styles.action, styles.add)}
              />
            )}
            <Dropdown>
              <DropdownTrigger
                render={
                  <Button
                    icon={MdMoreVert}
                    ariaLabel="More actions"
                    className={cx(styles.action, styles.more)}
                  />
                }
              />
              <DropdownContent>
                {relationship === "friends" && (
                  <DropdownItem onClick={() => run("remove")}>
                    Remove friend
                  </DropdownItem>
                )}
                {relationship === "incoming" && (
                  <DropdownItem onClick={() => run("decline")}>
                    Decline request
                  </DropdownItem>
                )}
                <DropdownItem onClick={() => setDialog("report")}>
                  Report user
                </DropdownItem>
                {relationship !== "blocked" && (
                  <>
                    <DropdownSeparator />
                    <DropdownDangerItem onClick={() => setDialog("block")}>
                      Block user
                    </DropdownDangerItem>
                  </>
                )}
              </DropdownContent>
            </Dropdown>
          </>
        )
      )}
      <ReportDialog
        userId={profile.id}
        open={dialog === "report"}
        onOpenChange={(open) => setDialog(open ? "report" : null)}
      />
      <ConfirmDialog
        open={dialog === "block"}
        onOpenChange={(open) => setDialog(open ? "block" : null)}
        title={`Block @${profile.username}?`}
        description="You won’t see them in searches or public rooms, and they can’t see your profile."
        confirmLabel="Block"
        danger
        pending={action.isPending}
        onConfirm={() => {
          run("block");
          setDialog(null);
        }}
      />
    </section>
  );
}
