import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Field, toast } from "@components";
import type { ApiUser } from "@types";
import { authApi } from "@features/auth/api";
import { passwordRule } from "@features/auth/schemas";
import { userApi } from "@features/user/api";
import { messageOf, useChangeEmail } from "@features/user/hooks";
import styles from "./edit.module.css";

const emailSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  password: z.string().min(1, "Enter your password"),
});
const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Enter your current password"),
  newPassword: passwordRule,
});

export function SecurityForms({ user }: { user: ApiUser }) {
  const changeEmail = useChangeEmail();
  const resend = useMutation({
    mutationFn: authApi.requestVerification,
    onSuccess: () => toast.success("If it still needs confirming, a link is on its way"),
  });
  const changePassword = useMutation({
    mutationFn: userApi.changePassword,
    onSuccess: () => {
      toast.success("Password changed. Other devices were signed out");
      passwordForm.reset();
    },
  });
  const emailForm = useForm({ resolver: zodResolver(emailSchema) });
  const passwordForm = useForm({ resolver: zodResolver(passwordSchema) });

  return (
    <>
      <div className={styles.stack}>
        <div className={styles.row}>
          <span>{user.email}</span>
          <span className={styles.muted}>{user.emailVerified ? "Confirmed" : "Not confirmed"}</span>
        </div>
        {!user.emailVerified && (
          <Button
            label="Send confirmation link"
            disabled={resend.isPending}
            onClick={() => resend.mutate()}
          />
        )}
      </div>
      <form
        className={styles.stack}
        noValidate
        onSubmit={emailForm.handleSubmit((values) =>
          changeEmail.mutate(values, { onSuccess: () => emailForm.reset() }),
        )}
      >
        <Field
          label="New email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="off"
          max={254}
          error={emailForm.formState.errors.email?.message}
          {...emailForm.register("email")}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="current-password"
          max={128}
          error={emailForm.formState.errors.password?.message}
          {...emailForm.register("password")}
        />
        {changeEmail.error && (
          <p
            className={styles.error}
            role="alert"
          >
            {messageOf(changeEmail.error)}
          </p>
        )}
        <Button
          label="Change email"
          disabled={changeEmail.isPending}
          onClick={() =>
            void emailForm.handleSubmit((values) =>
              changeEmail.mutate(values, { onSuccess: () => emailForm.reset() }),
            )()
          }
        />
      </form>
      <form
        className={styles.stack}
        noValidate
        onSubmit={passwordForm.handleSubmit((values) => changePassword.mutate(values))}
      >
        <Field
          label="Current password"
          type="password"
          autoComplete="current-password"
          max={128}
          error={passwordForm.formState.errors.currentPassword?.message}
          {...passwordForm.register("currentPassword")}
        />
        <Field
          label="New password"
          type="password"
          autoComplete="new-password"
          max={128}
          error={passwordForm.formState.errors.newPassword?.message}
          {...passwordForm.register("newPassword")}
        />
        {changePassword.error && (
          <p
            className={styles.error}
            role="alert"
          >
            {messageOf(changePassword.error)}
          </p>
        )}
        <Button
          label="Change password"
          disabled={changePassword.isPending}
          onClick={() =>
            void passwordForm.handleSubmit((values) => changePassword.mutate(values))()
          }
        />
      </form>
    </>
  );
}
