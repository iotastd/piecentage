import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";

import { Field, PageHeader } from "@components";

import { authApi } from "../../api";
import { AuthForm } from "../../components";
import { forgotSchema } from "../../schemas";

export function AuthForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const send = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: () => setSent(true),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(forgotSchema) });

  useEffect(() => {
    document.title = "Piecentage - Reset password";
  }, []);

  if (sent) {
    return (
      <main
        id="page-auth-forgot"
        className="page"
      >
        <PageHeader
          title="Check your email"
          subtitle="If that address has an account, a reset link is on its way."
        />
        <Link to="/login">Back to sign in</Link>
      </main>
    );
  }

  return (
    <main
      id="page-auth-forgot"
      className="page"
    >
      <AuthForm
        title="Reset password"
        submitLabel="Send link"
        pending={send.isPending}
        error={send.error ? "Could not send the link, try again later" : null}
        onSubmit={handleSubmit((values) => send.mutate(values.email))}
        footer={<Link to="/login">Back to sign in</Link>}
      >
        <Field
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="off"
          max={254}
          error={errors.email?.message}
          {...register("email")}
        />
      </AuthForm>
    </main>
  );
}
