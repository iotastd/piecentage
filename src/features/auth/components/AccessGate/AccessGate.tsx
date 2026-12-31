import { useNavigate } from "@tanstack/react-router";
import { MdLock } from "react-icons/md";

import { Button, PageHeader } from "@components";
import { useAuth } from "@hooks";
import { cx } from "@utils";

import styles from "./AccessGate.module.css";

interface AccessGateProps {
  need: "member" | "premium" | "admin";
  children: React.ReactNode;
}

// What a visitor sees instead of a page they can't use. The server enforces the same rules itself.
export function AccessGate({ need, children }: AccessGateProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (
    need === "admin"
      ? user.role === "admin"
      : !user.isGuest && (need === "member" || user.isPremium)
  ) {
    return children;
  }

  const [title, subtitle] = user.isGuest
    ? need === "premium"
      ? ["Premium", "Create an account first, then get premium to play solo."]
      : ["Members only", "Login or create a free account."]
    : need === "premium"
      ? ["Premium", "Solo mode is for premium members."]
      : ["Not allowed", "You don’t have access to this page."];

  return (
    <main className={cx("page", styles.root)}>
      <PageHeader
        IconComponent={MdLock}
        title={title}
        subtitle={subtitle}
      />
      {user.isGuest ? (
        <Button
          label="Create account"
          variant="primary"
          onClick={() => void navigate({ to: "/register" })}
        />
      ) : (
        need === "premium" && (
          <Button
            label="Get Premium"
            variant="primary"
            onClick={() => void navigate({ to: "/premium" })}
          />
        )
      )}
    </main>
  );
}
