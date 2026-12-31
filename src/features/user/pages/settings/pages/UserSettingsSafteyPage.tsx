import { useState } from "react";

import { SettingsInputField } from "@features/user/components";

import { BlockedModal, ReportedModal } from "../sections";

export function UserSettingsSafteyPage() {
  const [open, setOpen] = useState<"blocked" | "reported" | null>(null);
  const close = () => setOpen(null);

  return (
    <main
      id="page-user-settings-saftey"
      className="page page-user-settings"
    >
      <SettingsInputField
        label="Blocked accounts"
        onClick={() => setOpen("blocked")}
      />
      <SettingsInputField
        label="Reported accounts"
        onClick={() => setOpen("reported")}
      />
      <BlockedModal
        open={open === "blocked"}
        onClose={close}
      />
      <ReportedModal
        open={open === "reported"}
        onClose={close}
      />
    </main>
  );
}
