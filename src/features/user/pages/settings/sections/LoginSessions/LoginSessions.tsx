import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FaAndroid, FaApple, FaLinux, FaWindows } from "react-icons/fa";
import { MdDelete, MdDownloading } from "react-icons/md";

import { authApi } from "@features/auth/api";
import { ConfirmDialog, toast } from "@components";
import { useEndSession } from "@features/auth/hooks";
import { messageOf } from "@features/user/hooks";
import { cx, getOS, timeAgo } from "@utils";

import styles from "./LoginSessions.module.css";

export function LoginSessions() {
  const sessions = useQuery({ queryKey: ["sessions"], queryFn: authApi.sessions });
  const client = useQueryClient();
  const endSession = useEndSession();
  const [asking, setAsking] = useState(false);
  const onError = (error: unknown) => toast.error(messageOf(error));
  const revoke = useMutation({
    mutationFn: authApi.revokeSession,
    onSuccess: () => toast.success("Session ended"),
    onError,
    onSettled: () => client.invalidateQueries({ queryKey: ["sessions"] }),
  });
  const revokeAll = useMutation({
    mutationFn: authApi.logoutAll,
    onSuccess: endSession,
    onError,
  });

  const IconOS = (os: string) =>
    os === "Windows" ? (
      <FaWindows />
    ) : os === "iOS" || os === "macOS" ? (
      <FaApple />
    ) : os === "Linux" ? (
      <FaLinux />
    ) : (
      <FaAndroid />
    );
  return (
    <section
      id="section-login-sessions"
      className={styles.list}
    >
      {sessions.data && sessions.data.length >= 0 ? (
        sessions.data.map((ses) => {
          return (
            <div
              key={ses.id}
              className={styles.item}
            >
              <span className={styles.icon}>{IconOS(getOS(ses.userAgent))}</span>
              <span className={styles.name}>
                {getOS(ses.userAgent)}
                {ses.current && <span className={styles.badge}>current</span>}
              </span>
              <ul className={styles.timestamps}>
                <li className={styles.createdAt}>Started: {timeAgo(ses.createdAt)}</li>
                <li className={styles.lastUsedAt}>
                  Last seen: {timeAgo(ses.lastUsedAt)}
                </li>
              </ul>
              {ses.current ? (
                <button
                  type="button"
                  className={cx(styles.button, styles.danger)}
                  disabled={revokeAll.isPending}
                  onClick={() => setAsking(true)}
                >
                  End all sessions
                </button>
              ) : (
                <button
                  type="button"
                  className={cx(styles.button, styles.danger)}
                  aria-label="End this session"
                  title="End this session"
                  disabled={revoke.isPending}
                  onClick={() => revoke.mutate(ses.id)}
                >
                  <MdDelete className={styles.icon} />
                </button>
              )}
            </div>
          );
        })
      ) : (
        <div className={styles.item}>
          <span className={styles.icon}>
            <MdDownloading />
          </span>
          <span className={styles.name}>
            {sessions.isError ? "Couldn’t load" : "Loading.."}
          </span>
          <span className="timestamps">
            <li className={styles.createdAt}>Maybe refresh the page?</li>
          </span>
        </div>
      )}
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title="End all sessions?"
        description="You will be signed out on every device, including this one."
        confirmLabel="End all"
        danger
        pending={revokeAll.isPending}
        onConfirm={() => revokeAll.mutate()}
      />
    </section>
  );
}
