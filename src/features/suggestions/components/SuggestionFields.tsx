import { MdAdd, MdDelete } from "react-icons/md";

import { Button, Field } from "@components";

import { blankSlice, MAX_SLICES, type SuggestionDraft } from "../utils";

import styles from "@features/user/pages/friends/components/social.module.css";

interface SuggestionFieldsProps {
  draft: SuggestionDraft;
  onChange: (update: (current: SuggestionDraft) => SuggestionDraft) => void;
}

export function SuggestionFields({ draft, onChange }: SuggestionFieldsProps) {
  const setSlice = (id: string, change: { label?: string; percent?: string }) =>
    onChange((current) => ({
      ...current,
      slices: current.slices.map((slice) =>
        slice.id === id ? { ...slice, ...change } : slice,
      ),
    }));

  return (
    <div className={styles.form}>
      <Field
        label="Prompt"
        max={140}
        defaultValue={draft.prompt}
        placeholder="The question that will appear at the top of the puzzle."
        onChange={(event) => {
          const prompt = event.target.value;
          onChange((current) => ({ ...current, prompt }));
        }}
      />
      <Field
        label="Category (optional)"
        max={30}
        defaultValue={draft.category}
        placeholder="Food, sports, nature.."
        onChange={(event) => {
          const category = event.target.value;
          onChange((current) => ({ ...current, category }));
        }}
      />
      {draft.slices.map((slice, index) => (
        <div
          key={slice.id}
          className={styles.row}
        >
          <Field
            label={`Slice ${index + 1}`}
            max={40}
            defaultValue={slice.label}
            onChange={(event) => setSlice(slice.id, { label: event.target.value })}
          />
          <Field
            label="Percent"
            placeholder="%"
            type="number"
            inputMode="numeric"
            defaultValue={slice.percent}
            onChange={(event) => setSlice(slice.id, { percent: event.target.value })}
          />
          {draft.slices.length > 2 && (
            <Button
              icon={MdDelete}
              variant="text"
              ariaLabel={`Remove slice ${index + 1}`}
              onClick={() =>
                onChange((current) => ({
                  ...current,
                  slices: current.slices.filter((item) => item.id !== slice.id),
                }))
              }
            />
          )}
        </div>
      ))}
      {draft.slices.length < MAX_SLICES && (
        <Button
          label="Add slice"
          icon={MdAdd}
          iconPosition="right"
          onClick={() =>
            onChange((current) => ({
              ...current,
              slices: [...current.slices, blankSlice()],
            }))
          }
        />
      )}
    </div>
  );
}
