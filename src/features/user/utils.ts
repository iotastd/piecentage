export const userPath = (username: string, page = "") =>
  `/user/${encodeURIComponent(username)}${page && `/${page}`}`;
