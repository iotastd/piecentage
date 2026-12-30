import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AsyncList, Button, Card, toast } from "@components";
import { socialApi, suggestionApi } from "@features/user/api";
import styles from "@features/suggestions/pages/list/sections/sections.module.css";
import { Legend, MiniPie } from "@features/game/components";
import { cx, timeAgo } from "@utils";
import { useTitle } from "@hooks";
import { messageOf } from "@features/user/hooks";

export function PuzzlesListSection() {
  const client = useQueryClient();

  const pending = useQuery({
    queryKey: ["moderation", "puzzles"],
    queryFn: suggestionApi.pending,
  });
  const decide = useMutation({
    mutationFn: (run: () => Promise<unknown>) => run(),
    onSuccess: () => toast.success("Done"),
    onError: (error) => toast.error(messageOf(error)),
    onSettled: () => client.invalidateQueries({ queryKey: ["moderation"] }),
  });

  const action = (label: string, run: () => Promise<unknown>) => (
    <Button
      label={label}
      disabled={decide.isPending}
      onClick={() => decide.mutate(run)}
      variant={label === "Reject" ? "danger-reduced" : "accent"}
    />
  );

  return (
    <AsyncList
      query={pending}
      empty="Nothing waiting."
      skeletonHeight={8}
      render={(item) => (
        <div
          key={item.id}
          className={styles.item}
        >
          <header className={styles.header}>
            <code className={cx(styles.status, styles.pending)}>{item.id}</code>
            <p className={styles.time}>{timeAgo(item.createdAt)}</p>
          </header>
          <h1 className={styles.prompt}>{item.prompt}</h1>
          <div className={styles.body}>
            <MiniPie
              label="hi"
              values={item.slices.flatMap((v) => v.weight)}
              className={styles.pie}
            />
            <Legend
              className={styles.legend}
              labels={item.slices.flatMap((v) => v.label)}
            />
          </div>
          <div className={styles.actionList}>
            {action("Reject", () =>
              suggestionApi.review(item.id, false, "Not accepted"),
            )}
            {action("Approve", () => suggestionApi.review(item.id, true, ""))}
          </div>
        </div>
        // <Card
        //   key={item.id}
        //   caption={`${item.category} · @${item.author}`}
        //   title={item.prompt}
        // >
        //   <p>{item.slices.map((s) => `${s.label} ${s.weight / 10}%`).join(" · ")}</p>
        //   <div className={styles.actions}>
        //     {action("Approve", () => suggestionApi.review(item.id, true, ""))}
        //     {action("Reject", () =>
        //       suggestionApi.review(item.id, false, "Not accepted"),
        //     )}
        //   </div>
        // </Card>
      )}
    />
    // <AsyncList
    //   query={mine}
    //   empty="You haven’t suggested anything"
    //   render={(item) => (
    //     <div
    //       key={item.id}
    //       className={styles.item}
    //     >
    //       <header className={styles.header}>
    //         <p className={styles.time}>{timeAgo(item.createdAt)}</p>
    //         <code className={cx(styles.status, styles[item.status])}>
    //           {item.status}
    //         </code>
    //       </header>
    //       <h1 className={styles.prompt}>{item.prompt}</h1>
    //       <div className={styles.body}>
    //         <MiniPie
    //           label="hi"
    //           values={item.slices.flatMap((v) => v.weight)}
    //           className={styles.pie}
    //         />
    //         <Legend
    //           className={styles.legend}
    //           labels={item.slices.flatMap((v) => v.label)}
    //         />
    //       </div>
    //     </div>
    //   )}
    // />
  );
}
