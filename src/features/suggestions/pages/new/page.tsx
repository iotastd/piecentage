import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, Field, PageHeader, toast } from "@components";
import { useTitle } from "@hooks";
import { messageOf } from "@features/user/hooks";
import { suggestionApi } from "@features/user/api";
import styles from "@features/user/pages/friends/components/social.module.css";
import { MdAdd, MdDelete } from "react-icons/md";
import { useNavigate } from "@tanstack/react-router";

const blankSlice = () => ({ id: crypto.randomUUID(), label: "", percent: "" });
const blankForm = () => ({
  prompt: "",
  category: "",
  slices: [blankSlice(), blankSlice()],
});
// Typed as percentages with one decimal, stored as whole parts of 1000 so we take % here but send 1000 bcs kinda annoying to put 1000 whole but cant remove from system bcs alr implemented and it's lowkey better and takes less memory so idk huhu
const toWeight = (percent: string) => Math.round(Number(percent) * 10);
const MAX_SLICES = 7;

export function SuggestionsNewPage() {
  const client = useQueryClient();
  const [form, setForm] = useState(blankForm);
  const navigate = useNavigate();
  const send = useMutation({
    mutationFn: suggestionApi.create,
    onSuccess: () => {
      toast.success("Sent. A moderator will review it");
      setForm(blankForm());
      void client.invalidateQueries({ queryKey: ["suggestions"] });
    },
  });
  useTitle("Piecentage - Suggest a puzzle");

  const total = form.slices.reduce((sum, slice) => sum + toWeight(slice.percent), 0);
  const ready =
    form.prompt.trim().length >= 5 &&
    total === 1000 &&
    form.slices.every((slice) => slice.label.trim() && Number(slice.percent) >= 0);
  const setSlice = (id: string, change: { label?: string; percent?: string }) =>
    setForm((current) => ({
      ...current,
      slices: current.slices.map((slice) =>
        slice.id === id ? { ...slice, ...change } : slice,
      ),
    }));

  return (
    <main
      id="page-suggest-puzzle"
      className="page page-user-settings"
    >
      <PageHeader
        title="Open suggestion"
        subtitle="If it’s accepted, you get the credit."
      />
      <div
        key={send.submittedAt && !send.error ? send.submittedAt : "form"}
        className={styles.form}
      >
        <Field
          label="Prompt"
          max={140}
          placeholder="The question that will appear at the top of the puzzle."
          onChange={(event) => setForm({ ...form, prompt: event.target.value })}
        />
        <Field
          label="Category (optional)"
          max={30}
          placeholder="Food, sports, nature.."
          onChange={(event) => setForm({ ...form, category: event.target.value })}
        />
        {form.slices.map((slice, index) => (
          <div
            key={slice.id}
            className={styles.row}
          >
            <Field
              label={`Slice ${index + 1}`}
              max={40}
              onChange={(event) => setSlice(slice.id, { label: event.target.value })}
            />
            <Field
              label="Percent"
              placeholder="%"
              type="number"
              inputMode="numeric"
              onChange={(event) => setSlice(slice.id, { percent: event.target.value })}
            />
            {form.slices.length > 2 && (
              <Button
                icon={MdDelete}
                variant="text"
                onClick={() =>
                  setForm({
                    ...form,
                    slices: form.slices.filter((s) => s.id !== slice.id),
                  })
                }
              />
            )}
          </div>
        ))}
        {form.slices.length < MAX_SLICES && (
          <Button
            label="Add slice"
            icon={MdAdd}
            iconPosition="right"
            onClick={() => setForm({ ...form, slices: [...form.slices, blankSlice()] })}
          />
        )}
        {send.error && (
          <p
            className="text-summary"
            role="alert"
          >
            {messageOf(send.error)}
          </p>
        )}
      </div>
      <Button
        label={
          total / 10 !== 100
            ? `${total / 10}% of 100%`
            : ready
              ? "Submit for review"
              : "Fill out all fields"
        }
        className={styles.actionBtn}
        variant={!ready ? "text" : "primary"}
        disabled={!ready || send.isPending}
        onClick={() => {
          send.mutate({
            prompt: form.prompt.trim(),
            category: form.category.trim() || "general",
            slices: form.slices.map((slice) => ({
              label: slice.label.trim(),
              weight: toWeight(slice.percent),
            })),
          });
          navigate({ to: "/suggestions" });
        }}
      />
    </main>
  );
}
