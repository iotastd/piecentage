import type { LoadingViewProps } from "./LoadingView.types";
import styles from "./LoadingView.module.css";
import { cx } from "@utils";

export function LoadingView({ error }: LoadingViewProps){
    return(
        <section className={cx(styles.view)} aria-busy>
            <div className={cx(styles.piechart)} />
            <span className="text-summary">
                {error ?? "Loading.."}
            </span>
        </section>
    );
}