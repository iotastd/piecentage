import type { SuggestionInput } from "@features/user/api";
import type { Suggestion } from "@types";

export const MAX_SLICES = 7;

export interface SliceDraft {
  id: string;
  label: string;
  percent: string;
}

export interface SuggestionDraft {
  prompt: string;
  category: string;
  slices: SliceDraft[];
}

export const blankSlice = (): SliceDraft => ({
  id: crypto.randomUUID(),
  label: "",
  percent: "",
});

export const blankDraft = (): SuggestionDraft => ({
  prompt: "",
  category: "",
  slices: [blankSlice(), blankSlice()],
});

export const toDraft = (suggestion: Suggestion): SuggestionDraft => ({
  prompt: suggestion.prompt,
  category: suggestion.category,
  slices: suggestion.slices.map((slice) => ({
    id: crypto.randomUUID(),
    label: slice.label,
    percent: slice.weight === null ? "" : String(slice.weight / 10),
  })),
});

// Typed as percentages with one decimal, stored as whole parts of 1000
const toWeight = (percent: string) => Math.round(Number(percent) * 10);

// Figures are optional. Given at all, there must be one per slice adding up to 100%.
export function checkDraft(draft: SuggestionDraft) {
  const filled = draft.slices.filter((slice) => slice.percent.trim() !== "");
  const total = filled.reduce((sum, slice) => sum + toWeight(slice.percent), 0);
  const figuresOk =
    filled.length === 0 ||
    (filled.length === draft.slices.length &&
      total === 1000 &&
      filled.every((slice) => Number(slice.percent) >= 0));

  return {
    percent: filled.length ? total / 10 : null,
    ready:
      draft.prompt.trim().length >= 5 &&
      draft.slices.every((slice) => slice.label.trim()) &&
      figuresOk,
  };
}

export const toInput = (draft: SuggestionDraft): SuggestionInput => ({
  prompt: draft.prompt.trim(),
  category: draft.category.trim() || "general",
  slices: draft.slices.map((slice) => ({
    label: slice.label.trim(),
    ...(slice.percent.trim() && { weight: toWeight(slice.percent) }),
  })),
});

export const hasFigures = (slices: Suggestion["slices"]) =>
  slices.every((slice) => slice.weight !== null);
