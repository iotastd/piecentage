import { useEffect } from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { PageHeader } from "@components";

import { authApi } from "../../api";
import { meKey } from "../../hooks";

export function AuthVerifyEmailPage() {
  const params = useSearch({ strict: false });
  const token = params.token ?? "";
  const client = useQueryClient();

  // A link is single use, so it is spent exactly once even if the page renders twice
  const check = useQuery({
    queryKey: ["verify-email", token],
    queryFn: async () => {
      await authApi.verifyEmail(token);
      await client.invalidateQueries({ queryKey: meKey });
      return true;
    },
    enabled: token.length > 0,
    retry: false,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  useEffect(() => {
    document.title = "Piecentage - Confirm email";
  }, []);

  const title = check.isSuccess
    ? "Email confirmed"
    : check.isError || !token
      ? "Link not valid"
      : "Confirming…";

  return (
    <main
      id="page-auth-verify"
      className="page"
      aria-busy={check.isPending && !!token}
    >
      <PageHeader
        title={title}
        subtitle={
          check.isError || !token
            ? "This link has expired or was already used."
            : undefined
        }
      />
      <Link to="/">Continue</Link>
    </main>
  );
}
