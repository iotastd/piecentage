import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { AsyncList, Button, toast } from "@components";
import type { Suggestion } from "@types";
import { cx, timeAgo } from "@utils";
import { Legend, MiniPie } from "@features/game/components";
import { SuggestionFields } from "@features/suggestions/components/SuggestionFields";
import { checkDraft, hasFigures, toDraft, toInput } from "@features/suggestions/utils";
import { suggestionApi } from "@features/user/api";
import { messageOf } from "@features/user/hooks";

import styles from "@features/suggestions/pages/list/sections/sections.module.css";
import { MdExtensionOff } from "react-icons/md";

function useModeration() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: (run: () => Promise<unknown>) => run(),
    onSuccess: () => toast.success("Done"),
    onError: (error) => toast.error(messageOf(error)),
    onSettled: () => client.invalidateQueries({ queryKey: ["moderation"] }),
  });
}

function EditForm({ item, onDone }: { item: Suggestion; onDone: () => void }) {
  const [draft, setDraft] = useState(() => toDraft(item));
  const save = useModeration();
  const { ready } = checkDraft(draft);

  return (
    <>
      <SuggestionFields
        draft={draft}
        onChange={setDraft}
      />
      <div className={styles.actionList}>
        <Button
          label="Cancel"
          disabled={save.isPending}
          onClick={onDone}
        />
        <Button
          label="Save"
          variant="accent"
          disabled={!ready || save.isPending}
          onClick={() =>
            save.mutate(() => suggestionApi.edit(item.id, toInput(draft)), {
              onSuccess: onDone,
            })
          }
        />
      </div>
    </>
  );
}

function ReviewItem({ item }: { item: Suggestion }) {
  const [editing, setEditing] = useState(false);
  const decide = useModeration();
  const complete = hasFigures(item.slices);

  return (
    <div className={styles.item}>
      <header className={styles.header}>
        <code className={cx(styles.status, styles.pending)}>{item.id}</code>
        <p className={styles.time}>{timeAgo(item.createdAt)}</p>
      </header>
      {editing ? (
        <EditForm
          item={item}
          onDone={() => setEditing(false)}
        />
      ) : (
        <>
          <h1 className={styles.prompt}>{item.prompt}</h1>
          <div className={styles.body}>
            {complete && (
              <MiniPie
                label={item.prompt}
                values={item.slices.map((v) => v.weight ?? 0)}
                className={styles.pie}
              />
            )}
            <Legend
              className={styles.legend}
              labels={item.slices.map((v) => v.label)}
            />
          </div>
          <div className={styles.actionList}>
            <Button
              label="Reject"
              variant="danger-reduced"
              disabled={decide.isPending}
              onClick={() =>
                decide.mutate(() =>
                  suggestionApi.review(item.id, false, "Not accepted"),
                )
              }
            />
            <Button
              label="Edit"
              disabled={decide.isPending}
              onClick={() => setEditing(true)}
            />
            <Button
              label="Approve"
              variant="accent"
              disabled={!complete || decide.isPending}
              title={complete ? "Approve" : "Add percentages first"}
              onClick={() =>
                decide.mutate(() => suggestionApi.review(item.id, true, ""))
              }
            />
          </div>
        </>
      )}
    </div>
  );
}

export function PuzzlesModerationList() {
  const pending = useQuery({
    queryKey: ["moderation", "puzzles"],
    queryFn: suggestionApi.pending,
  });

  return (
    <AsyncList
      query={pending}
      EmptyStateIconComponent={MdExtensionOff}
      empty="No puzzles suggested."
      skeletonHeight={8}
      render={(item) => (
        <ReviewItem
          key={item.id}
          item={item}
        />
      )}
    />
  );
}
