import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button, Field, Modal, toast } from "@components";
import type { ApiUser } from "@types";
import { userApi } from "@features/user/api";
import { messageOf } from "@features/user/hooks";

type Credential = "username" | "email" | null;

interface Props {
  user: ApiUser;
  credential: Credential;
  onClose: () => void;
}

export function AccountCredentialModals({ user, credential, onClose }: Props) {
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email ?? "");
  const [password, setPassword] = useState("");

  const usernameMutation = useMutation({
    mutationFn: () => userApi.updateProfile({ username: username.trim() }),
    onSuccess: () => {
      toast.success("Username updated");
      onClose();
    },
    onError: (error) => toast.error(messageOf(error)),
  });

  const emailMutation = useMutation({
    mutationFn: () =>
      userApi.changeEmail({
        email: email.trim(),
        password,
      }),
    onSuccess: () => {
      toast.success("Email updated");
      onClose();
    },
    onError: (error) => toast.error(messageOf(error)),
  });

  useEffect(() => {
    if (!credential) {
      setUsername(user.username);
      setEmail(user.email ?? "");
      setPassword("");
      usernameMutation.reset();
      emailMutation.reset();
    }
  }, [credential]);

  const pending = usernameMutation.isPending || emailMutation.isPending;

  const close = (open: boolean) => {
    if (!open && !pending) onClose();
  };

  if (credential === "username") {
    return (
      <Modal
        open
        onOpenChange={close}
        title="Change username"
        description="Choose a new username for your account."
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
              disabled={
                pending || !username.trim() || username.trim() === user.username
              }
              onClick={() => usernameMutation.mutate()}
            />
          </>
        }
      >
        <Field
          label="Username"
          defaultValue={user.username}
          placeholder="Username"
          autoComplete="username"
          autoCapitalize="none"
          max={32}
          onChange={(event) => setUsername(event.target.value)}
          error={usernameMutation.error ? messageOf(usernameMutation.error) : undefined}
        />
      </Modal>
    );
  }

  if (credential === "email") {
    return (
      <Modal
        open
        onOpenChange={close}
        title="Change email"
        description="Enter your new email address and current password."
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
              disabled={pending || !email.trim() || !password}
              onClick={() => emailMutation.mutate()}
            />
          </>
        }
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
          error={emailMutation.error ? messageOf(emailMutation.error) : undefined}
        />
      </Modal>
    );
  }

  return null;
}
