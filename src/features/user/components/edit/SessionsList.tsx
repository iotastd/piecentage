import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, ConfirmDialog, toast } from "@components";
import { authApi } from "@features/auth/api";
import { useEndSession } from "@features/auth/hooks";
import styles from "./edit.module.css";

export function SessionsList() {
  const client = useQueryClient();
  const endSession = useEndSession();
  const [asking, setAsking] = useState(false);
  const sessions = useQuery({ queryKey: ["sessions"], queryFn: authApi.sessions });
  const revoke = useMutation({
    mutationFn: authApi.revokeSession,
    onSuccess: () => void client.invalidateQueries({ queryKey: ["sessions"] }),
    onError: () => toast.error("Could not end that session"),
  });
  const everywhere = useMutation({
    mutationFn: authApi.logoutAll,
    onError: () => toast.error("Could not sign out everywhere"),
  });

  return (
    <div className={styles.stack}>
      {sessions.isPending && (
        <p
          className={styles.muted}
          aria-busy="true"
        >
          Loading…
        </p>
      )}
      {sessions.data?.map((session) => (
        <div
          key={session.id}
          className={styles.session}
        >
          <span>
            {session.userAgent}
            <br />
            <span className={styles.muted}>
              {session.current ? "This device · " : ""}last used{" "}
              {new Date(session.lastUsedAt).toLocaleString()}
            </span>
          </span>
          {!session.current && (
            <Button
              label="End"
              title="End this session"
              disabled={revoke.isPending}
              onClick={() => revoke.mutate(session.id)}
            />
          )}
        </div>
      ))}
      <Button
        label="Sign out everywhere"
        onClick={() => setAsking(true)}
      />
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title="Sign out everywhere?"
        description="Every device, including this one, will have to sign in again."
        confirmLabel="Sign out everywhere"
        danger
        pending={everywhere.isPending}
        onConfirm={() =>
          everywhere.mutate(undefined, {
            onSuccess: () => {
              setAsking(false);
              endSession();
            },
          })
        }
      />
    </div>
  );
}
