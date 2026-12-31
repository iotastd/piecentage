import { z } from "zod";

import { api } from "@services";
import {
  friendOverviewSchema,
  openReportSchema,
  playerSchema,
  reportSchema,
  suggestionSchema,
} from "@types";

const empty = z.object({});

export const socialApi = {
  overview: () => api.get("/social/friends", friendOverviewSchema),
  request: (id: string) => api.post(`/social/requests/${id}`, empty),
  accept: (id: string) => api.post(`/social/requests/${id}/accept`, empty),
  remove: (id: string) => api.delete(`/social/friends/${id}`, empty),
  blocked: () => api.get("/social/blocks", z.array(playerSchema)),
  block: (id: string) => api.post(`/social/blocks/${id}`, empty),
  unblock: (id: string) => api.delete(`/social/blocks/${id}`, empty),
  search: (query: string, signal?: AbortSignal) =>
    api.get(
      `/social/search?q=${encodeURIComponent(query)}`,
      z.array(playerSchema),
      signal,
    ),
  report: (input: {
    targetType: "user" | "puzzle";
    targetId: string;
    reason: string;
    details: string;
  }) => api.post("/social/reports", empty, input),
  myReports: () => api.get("/social/reports", z.array(reportSchema)),
  withdrawReport: (id: string) => api.delete(`/social/reports/${id}`, empty),
  openReports: () => api.get("/social/moderation/reports", z.array(openReportSchema)),
  closeReport: (id: string, status: "resolved" | "dismissed") =>
    api.patch(`/social/moderation/reports/${id}`, empty, { status }),
};

export interface SuggestionInput {
  prompt: string;
  category: string;
  slices: { label: string; weight?: number }[];
}

export const suggestionApi = {
  mine: () => api.get("/suggestions", z.array(suggestionSchema)),
  create: (input: SuggestionInput) => api.post("/suggestions", suggestionSchema, input),
  edit: (id: string, input: SuggestionInput) =>
    api.patch(`/suggestions/${id}`, suggestionSchema, input),
  pending: () => api.get("/suggestions/pending", z.array(suggestionSchema)),
  review: (id: string, approve: boolean, note: string) =>
    api.post(`/suggestions/${id}/review`, suggestionSchema, { approve, note }),
};
