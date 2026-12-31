import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MdBlock, MdPersonOff, MdReportOff, MdUndo } from "react-icons/md";

import { AsyncList, Button, Modal, toast } from "@components";
import { socialApi } from "@features/user/api";
import { messageOf, useSocialAction } from "@features/user/hooks";
import { PlayerRow } from "@features/user/pages/friends/components";

interface SafetyModalProps {
  open: boolean;
  onClose: () => void;
}

function SafetyModal({
  title,
  open,
  onClose,
  children,
}: SafetyModalProps & { title: string; children: React.ReactNode }) {
  return (
    <Modal
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          onClose();
        }
      }}
      title={title}
      footer={
        <Button
          label="Done"
          variant="primary"
          onClick={onClose}
        />
      }
    >
      {children}
    </Modal>
  );
}

// Keeps the row from opening the profile when an action inside it is pressed
const act = (run: () => void) => (event: React.MouseEvent) => {
  event.preventDefault();
  event.stopPropagation();
  run();
};

export function BlockedModal(props: SafetyModalProps) {
  const blocked = useQuery({
    queryKey: ["social", "blocked"],
    queryFn: socialApi.blocked,
    enabled: props.open,
  });
  const action = useSocialAction();

  return (
    <SafetyModal
      title="Blocked accounts"
      {...props}
    >
      <AsyncList
        query={blocked}
        EmptyStateIconComponent={MdPersonOff}
        empty="You haven’t blocked anyone."
        render={(player) => (
          <PlayerRow
            key={player.id}
            player={player}
          >
            <Button
              icon={MdUndo}
              variant="solid"
              ariaLabel={`Unblock ${player.displayName}`}
              disabled={action.isPending}
              onClick={act(() =>
                action.mutate({ action: "unblock", userId: player.id }),
              )}
            />
          </PlayerRow>
        )}
      />
    </SafetyModal>
  );
}

export function ReportedModal(props: SafetyModalProps) {
  const client = useQueryClient();
  const reports = useQuery({
    queryKey: ["social", "reports"],
    queryFn: socialApi.myReports,
    enabled: props.open,
  });
  const action = useSocialAction();
  const withdraw = useMutation({
    mutationFn: socialApi.withdrawReport,
    onSuccess: () => toast.success("Report withdrawn"),
    onError: (error) => toast.error(messageOf(error)),
    onSettled: () => client.invalidateQueries({ queryKey: ["social", "reports"] }),
  });

  return (
    <SafetyModal
      title="Reported accounts"
      {...props}
    >
      <AsyncList
        query={reports}
        EmptyStateIconComponent={MdReportOff}
        empty="You haven’t reported anyone."
        render={(report) => {
          const note = `${report.reason.replace("_", " ")} · ${report.status}`;
          const { player } = report;

          if (!player) {
            return <p key={report.id}>Removed account · {note}</p>;
          }

          return (
            <PlayerRow
              key={report.id}
              player={player}
              note={note}
            >
              {report.status === "open" && (
                <Button
                  icon={MdUndo}
                  ariaLabel={`Withdraw your report of ${player.displayName}`}
                  disabled={withdraw.isPending}
                  onClick={act(() => withdraw.mutate(report.id))}
                />
              )}
              <Button
                icon={report.blocked ? MdUndo : MdBlock}
                variant={report.blocked ? "accent" : "danger-reduced"}
                ariaLabel={`${report.blocked ? "Unblock" : "Block"} ${player.displayName}`}
                disabled={action.isPending}
                onClick={act(() =>
                  action.mutate({
                    action: report.blocked ? "unblock" : "block",
                    userId: player.id,
                  }),
                )}
              />
            </PlayerRow>
          );
        }}
      />
    </SafetyModal>
  );
}
