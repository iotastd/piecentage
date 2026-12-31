import { useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Field } from "@components";
import { useAuth } from "@hooks";
import { ApiClientError } from "@services";

import { AuthForm } from "../../components";
import { useRegister } from "../../hooks";
import { registerSchema } from "../../schemas";
import type { RegisterForm } from "../../schemas";

export function AuthRegisterPage() {
  const navigate = useNavigate();
  const { isGuest } = useAuth();
  const register = useRegister();
  const {
    register: field,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  useEffect(() => {
    document.title = "Piecentage - Create account";
  }, []);

  // Server-side field problems (name taken, password too weak) are shown under the matching field
  const server = register.error instanceof ApiClientError ? register.error : null;
  const fieldError = (name: string) =>
    server?.errors.find((error) => error.path === name)?.message;
  const message = server
    ? server.errors.length
      ? null
      : server.message
    : register.error
      ? "Could not reach the server"
      : null;

  return (
    <main
      id="page-auth-register"
      className="page"
    >
      <AuthForm
        title="Create an account"
        subtitle={isGuest ? "From a guest to a member of Piecentage" : "Piecentage"}
        submitLabel="Create account"
        pending={register.isPending}
        error={message}
        onSubmit={handleSubmit((values) =>
          register.mutate(values, {
            onSuccess: () => navigate({ to: "/", replace: true }),
          }),
        )}
        footer={
          <span>
            Already have an account? <Link to="/login">Login instead</Link>
          </span>
        }
      >
        <Field
          label="Username"
          autoComplete="off"
          autoCapitalize="off"
          max={20}
          error={errors.username?.message ?? fieldError("username")}
          placeholder="blazeboii69"
          {...field("username")}
        />
        <Field
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="off"
          autoCapitalize="off"
          placeholder="example@mail.com"
          max={254}
          error={errors.email?.message ?? fieldError("email")}
          {...field("email")}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="off"
          placeholder={"*".repeat(12)}
          max={128}
          error={errors.password?.message ?? fieldError("password")}
          {...field("password")}
        />
      </AuthForm>
    </main>
  );
}
