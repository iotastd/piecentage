import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Button, Modal, toast } from "@components";
import { REPORT_REASONS } from "@types";
import { messageOf } from "@features/user/hooks";

import { socialApi } from "../../../api/social.api";

import styles from "./social.module.css";

interface ReportDialogProps {
  userId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReportDialog({ userId, open, onOpenChange }: ReportDialogProps) {
  const client = useQueryClient();
  const [reason, setReason] = useState<string>(REPORT_REASONS[0].value);
  const [details, setDetails] = useState("");
  const report = useMutation({
    mutationFn: socialApi.report,
    onSuccess: () => {
      toast.success("Report sent. A moderator will look at it");
      onOpenChange(false);
      setDetails("");
      void client.invalidateQueries({ queryKey: ["social", "reports"] });
    },
    onError: (error) => toast.error(messageOf(error)),
  });

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Report this player"
      description="Reports are read by a moderator."
      footer={
        <>
          <Button
            label="Cancel"
            onClick={() => onOpenChange(false)}
          />
          <Button
            label="Send report"
            variant="primary"
            disabled={report.isPending}
            onClick={() =>
              report.mutate({ targetType: "user", targetId: userId, reason, details })
            }
          />
        </>
      }
    >
      <div className={styles.form}>
        <label>
          Reason
          <select
            className={styles.select}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          >
            {REPORT_REASONS.map((item) => (
              <option
                key={item.value}
                value={item.value}
              >
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Details (optional)
          <textarea
            className={styles.textarea}
            maxLength={500}
            value={details}
            onChange={(event) => setDetails(event.target.value)}
          />
        </label>
      </div>
    </Modal>
  );
}
