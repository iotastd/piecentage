import { PageHeader } from "@components";

import type { AuthFormProps } from "./AuthForm.types";

import styles from "./AuthForm.module.css";

export function AuthForm({
  title,
  subtitle,
  submitLabel,
  pending = false,
  error,
  onSubmit,
  children,
  footer,
}: AuthFormProps) {
  return (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
      />
      <form
        className={styles.form}
        onSubmit={onSubmit}
        noValidate
      >
        {children}

        {error && (
          <p
            className={styles.error}
            role="alert"
          >
            {error}
          </p>
        )}

        <SubmitButton
          label={submitLabel}
          pending={pending}
        />
      </form>

      {footer && <div className={styles.footer}>{footer}</div>}
    </>
  );
}

// A real submit button!!!! Enter works and screen readers announce it as the form's action ass well

function SubmitButton({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button
      type="submit"
      className={styles.submit}
      disabled={pending}
      aria-busy={pending}
    >
      {label}
    </button>
  );
}
