import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";

import { Button, PageHeader, toast } from "@components";
import { useTitle } from "@hooks";
import { messageOf } from "@features/user/hooks";
import { suggestionApi } from "@features/user/api";

import { SuggestionFields } from "../../components/SuggestionFields";
import { blankDraft, checkDraft, toInput } from "../../utils";

import styles from "@features/user/pages/friends/components/social.module.css";

export function SuggestionsNewPage() {
  const client = useQueryClient();
  const navigate = useNavigate();
  const [draft, setDraft] = useState(blankDraft);
  const send = useMutation({
    mutationFn: suggestionApi.create,
    onSuccess: () => {
      toast.success("Sent. A moderator will review it");
      void client.invalidateQueries({ queryKey: ["suggestions"] });
      navigate({ to: "/suggestions" });
    },
  });
  useTitle("Piecentage - Suggest a puzzle");

  const { percent, ready } = checkDraft(draft);

  return (
    <main
      id="page-suggest-puzzle"
      className="page page-user-settings"
    >
      <PageHeader
        title="Open suggestion"
        subtitle="If it’s accepted, you get the credit."
      />
      <SuggestionFields
        draft={draft}
        onChange={setDraft}
      />
      {send.error && (
        <p
          className="text-summary"
          role="alert"
        >
          {messageOf(send.error)}
        </p>
      )}
      <Button
        label={
          percent !== null && percent !== 100
            ? `${percent}% of 100%`
            : ready
              ? "Submit for review"
              : "Fill out all fields"
        }
        className={styles.actionBtn}
        variant={!ready ? "text" : "primary"}
        disabled={!ready || send.isPending}
        onClick={() => send.mutate(toInput(draft))}
      />
    </main>
  );
}
