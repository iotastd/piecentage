import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Button, Field, Modal, toast } from "@components";
import type { ApiUser } from "@types";
import { meKey } from "@features/auth/hooks";
import { passwordRule } from "@features/auth/schemas";
import { userApi } from "@features/user/api";
import { messageOf } from "@features/user/hooks";

export type Credential = "username" | "email" | "password" | null;

interface Props {
  user: ApiUser;
  credential: Credential;
  onClose: () => void;
}

interface FormProps {
  user: ApiUser;
  onClose: () => void;
}

interface CredentialModalProps {
  title: string;
  description: string;
  pending: boolean;
  ready: boolean;
  onSave: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

function CredentialModal({
  title,
  description,
  pending,
  ready,
  onSave,
  onClose,
  children,
}: CredentialModalProps) {
  return (
    <Modal
      open
      onOpenChange={(open) => {
        if (!open && !pending) {
          onClose();
        }
      }}
      title={title}
      description={description}
      footer={
        <>
          <Button
            label="Cancel"
            onClick={onClose}
            disabled={pending}
          />
          <Button
            label="Save"
            variant="primary"
            disabled={pending || !ready}
            onClick={onSave}
          />
        </>
      }
    >
      {children}
    </Modal>
  );
}

// Each form is only mounted while its modal is open, so it always starts fresh
function useCredentialMutation<Result>(
  run: () => Promise<Result>,
  success: string,
  onClose: () => void,
) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: run,
    onSuccess: () => {
      toast.success(success);
      void client.invalidateQueries({ queryKey: meKey });
      void client.invalidateQueries({ queryKey: ["sessions"] });
      onClose();
    },
    onError: (error) => toast.error(messageOf(error)),
  });
}

function UsernameModal({ user, onClose }: FormProps) {
  const client = useQueryClient();
  const [username, setUsername] = useState(user.username);
  const save = useMutation({
    mutationFn: () => userApi.updateProfile({ username: username.trim() }),
    onSuccess: (updated) => {
      toast.success("Username updated");
      onClose();
      // The route guard moves the page to the new address once this changes
      client.setQueryData(meKey, updated);
    },
    onError: (error) => toast.error(messageOf(error)),
  });

  return (
    <CredentialModal
      title="Change username"
      description="Choose a new username for your account."
      pending={save.isPending}
      ready={!!username.trim() && username.trim() !== user.username}
      onSave={() => save.mutate()}
      onClose={onClose}
    >
      <Field
        label="Username"
        defaultValue={user.username}
        placeholder="Username"
        autoComplete="username"
        autoCapitalize="none"
        max={32}
        onChange={(event) => setUsername(event.target.value)}
        error={save.error ? messageOf(save.error) : undefined}
      />
    </CredentialModal>
  );
}

function EmailModal({ user, onClose }: FormProps) {
  const [email, setEmail] = useState(user.email ?? "");
  const [password, setPassword] = useState("");
  const save = useCredentialMutation(
    () => userApi.changeEmail({ email: email.trim(), password }),
    "Email updated",
    onClose,
  );

  return (
    <CredentialModal
      title="Change email"
      description="Enter your new email address and current password."
      pending={save.isPending}
      ready={!!email.trim() && !!password}
      onSave={() => save.mutate()}
      onClose={onClose}
    >
      <Field
        label="Email"
        type="email"
        defaultValue={user.email ?? ""}
        placeholder="Email address"
        autoComplete="email"
        max={254}
        onChange={(event) => setEmail(event.target.value)}
      />

      <Field
        label="Current password"
        type="password"
        autoComplete="current-password"
        max={128}
        onChange={(event) => setPassword(event.target.value)}
        error={save.error ? messageOf(save.error) : undefined}
      />
    </CredentialModal>
  );
}

function PasswordModal({ onClose }: FormProps) {
  const [currentPassword, setCurrent] = useState("");
  const [newPassword, setNew] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const rule = passwordRule.safeParse(newPassword);
  const save = useCredentialMutation(
    () => userApi.changePassword({ currentPassword, newPassword }),
    "Password changed. Other devices were signed out",
    onClose,
  );

  return (
    <CredentialModal
      title="Change password"
      description="Other devices will be signed out."
      pending={save.isPending}
      ready={!!currentPassword && rule.success && newPassword === confirmation}
      onSave={() => save.mutate()}
      onClose={onClose}
    >
      <Field
        label="Current password"
        type="password"
        autoComplete="current-password"
        max={128}
        onChange={(event) => setCurrent(event.target.value)}
        error={save.error ? messageOf(save.error) : undefined}
      />
      <Field
        label="New password"
        type="password"
        autoComplete="new-password"
        max={128}
        onChange={(event) => setNew(event.target.value)}
        error={newPassword && !rule.success ? rule.error.issues[0]?.message : undefined}
      />
      <Field
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        max={128}
        onChange={(event) => setConfirmation(event.target.value)}
        error={
          confirmation && confirmation !== newPassword
            ? "The passwords don’t match"
            : undefined
        }
      />
    </CredentialModal>
  );
}

const MODALS = { username: UsernameModal, email: EmailModal, password: PasswordModal };

export function AccountCredentialModals({ user, credential, onClose }: Props) {
  if (!credential) {
    return null;
  }

  const Form = MODALS[credential];
  return (
    <Form
      user={user}
      onClose={onClose}
    />
  );
}
