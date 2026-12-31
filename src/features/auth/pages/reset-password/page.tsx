import { useEffect } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";

import { Field, PageHeader, toast } from "@components";
import { ApiClientError } from "@services";

import { authApi } from "../../api";
import { AuthForm } from "../../components";
import { resetSchema } from "../../schemas";

export function AuthResetPasswordPage() {
  const navigate = useNavigate();
  const params = useSearch({ strict: false });
  const token = params.token ?? "";
  const reset = useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => {
      toast.success("Password changed");
      navigate({ to: "/login", replace: true });
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(resetSchema) });

  useEffect(() => {
    document.title = "Piecentage - New password";
  }, []);

  if (!token) {
    return (
      <main
        id="page-auth-reset"
        className="page"
      >
        <PageHeader
          title="Link not valid"
          subtitle="Ask for a new reset link."
        />
        <Link to="/forgot-password">Send a new link</Link>
      </main>
    );
  }

  return (
    <main
      id="page-auth-reset"
      className="page"
    >
      <AuthForm
        title="Choose a new password"
        submitLabel="Change password"
        pending={reset.isPending}
        error={
          reset.error instanceof ApiClientError
            ? (reset.error.errors[0]?.message ?? reset.error.message)
            : reset.error
              ? "Could not reach the server"
              : null
        }
        onSubmit={handleSubmit((values) =>
          reset.mutate({ token, password: values.password }),
        )}
      >
        <Field
          label="New password"
          type="password"
          autoComplete="new-password"
          max={128}
          error={errors.password?.message}
          {...register("password")}
        />
      </AuthForm>
    </main>
  );
}
