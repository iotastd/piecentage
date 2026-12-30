import { RouterProvider } from "@tanstack/react-router";

import { router } from "@routes";

export const App = () => {
  document.getElementById("preload")?.classList.add("is-hidden");

  return <RouterProvider router={router} />;
};
