import { authApi } from "@features/auth/api";
import styles from "./LoginSessions.module.css";
import { useQuery } from "@tanstack/react-query";
import { cx, getOS, timeAgo } from "@utils";
import { FaAndroid, FaApple, FaLinux, FaWindows } from "react-icons/fa";
import { MdDelete, MdDownloading } from "react-icons/md";

export function LoginSessions() {
  const sessions = useQuery({ queryKey: ["sessions"], queryFn: authApi.sessions });

  const IconOS = (os: string) =>
    os === "Windows" ? (
      <FaWindows />
    ) : os === "iOs" ? (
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
            <div className={styles.item}>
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
                <button className={cx(styles.button, styles.danger)}>
                  End all sessions
                </button>
              ) : (
                <button className={cx(styles.button, styles.danger)}>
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
          <span className={styles.name}>Loading..</span>
          <span className="timestamps">
            <li className={styles.createdAt}>Maybe refresh the page?</li>
          </span>
        </div>
      )}
    </section>
  );
}
