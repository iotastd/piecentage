import { useQuery } from "@tanstack/react-query";
import { AsyncList } from "@components";
import { suggestionApi } from "@features/user/api";
import styles from "./sections.module.css";
import { Legend, MiniPie } from "@features/game/components";
import { capitalize, cx, timeAgo } from "@utils";

export function SuggestionListSection() {
  const mine = useQuery({ queryKey: ["suggestions"], queryFn: suggestionApi.mine });

  return (
    <AsyncList
      query={mine}
      empty="You haven’t suggested anything"
      render={(item) => (
        <div
          key={item.id}
          className={styles.item}
        >
          <header className={styles.header}>
            <code className={cx(styles.status, styles[item.status])}>
              {capitalize(item.status)}
            </code>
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
          {item.note && <article className={styles.note}>{item.note}</article>}
        </div>
      )}
    />
  );
}
