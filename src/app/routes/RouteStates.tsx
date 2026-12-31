import { MdArrowBack, MdRefresh } from "react-icons/md";

import { Skeleton } from "@components";
import { ErrorPage } from "@features/error/page";

export function NotFound() {
  return (
    <ErrorPage
      code={404}
      message="Page not found"
      action={{ path: "/", icon: MdArrowBack, label: "Return to homepage" }}
    />
  );
}

export function RouteError() {
  return (
    <ErrorPage
      code={500}
      message="Something went wrong on this page"
      action={{
        icon: MdRefresh,
        label: "Reload",
        onClick: () => window.location.reload(),
      }}
    />
  );
}

export function RoutePending() {
  return (
    <main
      className="page"
      aria-busy="true"
    >
      <Skeleton />
    </main>
  );
}
