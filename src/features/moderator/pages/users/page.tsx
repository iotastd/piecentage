import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MdCheck, MdCheckCircle, MdClose } from "react-icons/md";

import { AsyncList, Button, toast } from "@components";
import { useTitle } from "@hooks";
import { socialApi } from "@features/user/api";
import { messageOf } from "@features/user/hooks";
import { PlayerRow } from "@features/user/pages/friends/components";

export function ReviewReportedUsers() {
  const client = useQueryClient();
  const reports = useQuery({
    queryKey: ["moderation", "reports"],
    queryFn: socialApi.openReports,
  });
  const close = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "resolved" | "dismissed" }) =>
      socialApi.closeReport(id, status),
    onSuccess: () => toast.success("Done"),
    onError: (error) => toast.error(messageOf(error)),
    onSettled: () => client.invalidateQueries({ queryKey: ["moderation"] }),
  });
  useTitle("Piecentage - Moderation");

  return (
    <main
      id="page-moderation-users"
      className="page"
    >
      <AsyncList
        query={reports}
        empty="No open reports."
        EmptyStateIconComponent={MdCheckCircle}
        render={(report) => {
          const note = [report.reason.replace("_", " "), report.details]
            .filter(Boolean)
            .join(" · ");
          const actions = (["dismissed", "resolved"] as const).map((status) => (
            <Button
              key={status}
              icon={status === "resolved" ? MdCheck : MdClose}
              variant={status === "resolved" ? "accent" : "danger-reduced"}
              ariaLabel={status === "resolved" ? "Resolve report" : "Dismiss report"}
              disabled={close.isPending}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                close.mutate({ id: report.id, status });
              }}
            />
          ));

          return report.player ? (
            <PlayerRow
              key={report.id}
              player={report.player}
              note={note}
            >
              {actions}
            </PlayerRow>
          ) : (
            <p key={report.id}>
              Removed account · {note} {actions}
            </p>
          );
        }}
      />
    </main>
  );
}
