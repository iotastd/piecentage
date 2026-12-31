import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { MdDelete, MdDownload } from "react-icons/md";

import { Button, ConfirmDialog, Field, Modal, toast } from "@components";
import type { ApiUser } from "@types";
import { useEndSession } from "@features/auth/hooks";
import { userApi } from "@features/user/api";
import { messageOf } from "@features/user/hooks";
import { SettingsInputField } from "@features/user/components";

import styles from "./sections.module.css";

export function DataControls({ user }: { user: ApiUser }) {
  const navigate = useNavigate();
  const endSession = useEndSession();

  const [asking, setAsking] = useState(false);
  const [password, setPassword] = useState("");
  const [downloading, setDownloading] = useState(false);

  const download = useMutation({
    mutationFn: userApi.exportData,
    onSuccess: (data) => {
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "piecentage-data.json";
      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 0);
      setDownloading(false);
    },
    onError: (error) => toast.error(messageOf(error)),
  });

  const remove = useMutation({
    mutationFn: () => userApi.deleteAccount(user.isGuest ? undefined : password),
    onSuccess: () => {
      setAsking(false);
      toast.success("Your account was deleted");
      navigate({ to: "/", replace: true });
      endSession();
    },
    onError: (error) => toast.error(messageOf(error)),
  });

  return (
    <div className={styles.stack}>
      <SettingsInputField
        label="Download my data"
        IconComponent={MdDownload}
        onClick={() => setDownloading(true)}
      />

      <Modal
        open={downloading}
        onOpenChange={(open) => {
          if (!download.isPending) {
            setDownloading(open);
          }
        }}
        title="Download my data"
        description="Your profile, games and results in one file."
        footer={
          <>
            <Button
              label="Cancel"
              disabled={download.isPending}
              onClick={() => setDownloading(false)}
            />
            <Button
              label={download.isPending ? "Preparing..." : "Download"}
              variant="primary"
              disabled={download.isPending}
              onClick={() => download.mutate()}
            />
          </>
        }
      />

      <SettingsInputField
        variant="danger"
        label="Delete my account"
        IconComponent={MdDelete}
        onClick={() => setAsking(true)}
      />

      {user.isGuest ? (
        <ConfirmDialog
          open={asking}
          onOpenChange={setAsking}
          title="Delete this guest account?"
          description="Your games and stats will be erased for good."
          confirmLabel="Delete"
          danger
          pending={remove.isPending}
          onConfirm={() => remove.mutate()}
        />
      ) : (
        <Modal
          open={asking}
          onOpenChange={(open) => {
            if (!open && !remove.isPending) {
              setAsking(false);
              setPassword("");
              remove.reset();
            }
          }}
          title="Delete your account?"
          description="Your profile, games and stats will be erased for good. Enter your password to confirm."
          footer={
            <>
              <Button
                label="Cancel"
                disabled={remove.isPending}
                onClick={() => setAsking(false)}
              />
              <Button
                label="Delete"
                variant="primary"
                disabled={remove.isPending || !password}
                onClick={() => remove.mutate()}
              />
            </>
          }
        >
          <Field
            label="Password"
            type="password"
            autoComplete="current-password"
            max={128}
            onChange={(event) => setPassword(event.target.value)}
            error={remove.error ? messageOf(remove.error) : undefined}
          />
        </Modal>
      )}
    </div>
  );
}
