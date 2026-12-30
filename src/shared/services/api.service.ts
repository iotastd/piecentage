import type { z } from "zod";

const BASE = import.meta.env.VITE_API_URL ?? "/api/v1";

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly errors: { path: string; message: string }[];

  constructor(
    status: number,
    code: string,
    message: string,
    errors: { path: string; message: string }[] = [],
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.errors = errors;
  }
}

type Method = "GET" | "POST" | "PATCH" | "DELETE";

interface Envelope {
  success: boolean;
  message?: string;
  code?: string;
  data?: unknown;
  errors?: { path: string; message: string }[];
}

// Called when a signed-in session can't be renewed any more (for example after a password reset on another device)
let onSessionLost: (() => void) | undefined;

export function setSessionLostHandler(handler: () => void) {
  onSessionLost = handler;
}

// Several requests failing at once share one refresh, so a refresh token is never spent twice
let refreshing: Promise<boolean> | null = null;

// Tabs share the refresh cookie and each token works once, so only one tab may refresh at a time
function exclusively<T>(run: () => Promise<T>): Promise<T> {
  return navigator.locks ? navigator.locks.request("pc-refresh", run) : run();
}

function refreshSession() {
  refreshing ??= exclusively(() =>
    fetch(`${BASE}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }),
  )
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      refreshing = null;
    });

  return refreshing;
}

async function send(
  method: Method,
  path: string,
  body?: unknown,
  signal?: AbortSignal,
) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    credentials: "include",
    signal,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  let envelope: Envelope | null;

  try {
    envelope = (await res.json()) as Envelope;
  } catch {
    envelope = null;
  }

  return { res, envelope };
}

export async function request<T>(
  method: Method,
  path: string,
  schema: z.ZodType<T>,
  body?: unknown,
  signal?: AbortSignal,
): Promise<T> {
  let { res, envelope } = await send(method, path, body, signal);

  // An expired access token is renewed once, quietly, and the request is repeated
  if (res.status === 401 && !path.startsWith("/auth/")) {
    if (await refreshSession()) {
      ({ res, envelope } = await send(method, path, body, signal));
    }

    // Loading "who am I" handles its own 401; reporting it here would restart it for ever
    if (res.status === 401 && path !== "/user/me") {
      onSessionLost?.();
    }
  }

  if (!res.ok || !envelope?.success) {
    throw new ApiClientError(
      res.status,
      envelope?.code ?? "UNKNOWN",
      envelope?.message ?? "Something went wrong",
      envelope?.errors,
    );
  }

  // Nothing from the server is trusted blindly: the response must match the shape the app expects
  return schema.parse(envelope.data);
}

export const api = {
  get: <T>(path: string, schema: z.ZodType<T>, signal?: AbortSignal) =>
    request("GET", path, schema, undefined, signal),
  post: <T>(path: string, schema: z.ZodType<T>, body: unknown = {}) =>
    request("POST", path, schema, body),
  patch: <T>(path: string, schema: z.ZodType<T>, body: unknown = {}) =>
    request("PATCH", path, schema, body),
  delete: <T>(path: string, schema: z.ZodType<T>, body: unknown = {}) =>
    request("DELETE", path, schema, body),
};

export const apiBase = BASE;
