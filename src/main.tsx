import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";

import "@styles";
import { routes } from "@routes";

const container = document.getElementById("root");
const root = createRoot(container!);

root.render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
);
