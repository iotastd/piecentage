import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import { PageSection, toast } from "@components";
import { useJoinRoom } from "@features/room/hooks";
import { isRoomCode, normalizeCode, roomPath } from "@features/room/utils";
import { CodeField } from "@features/room/components/CodeField/CodeField";

import styles from "./sections.module.css";

export function InputCodeSection() {
  const navigate = useNavigate();
  const join = useJoinRoom();
  const [code, setCode] = useState("");

  function submitCode(value = code) {
    if (join.isPending) return;

    if (!isRoomCode(value)) {
      toast.error("Your room code is invalid!");
      return;
    }

    join.mutate(value, {
      onSuccess: (state) => navigate({ to: roomPath(state.room.code, "lobby") }),
    });
  }

  return (
    <PageSection
      id="section-code"
      title="Enter room code"
      className={styles.inputCode}
    >
      <CodeField
        onChange={(value) => setCode(normalizeCode(value))}
        onClick={submitCode}
        onComplete={submitCode}
      />
    </PageSection>
  );
}
