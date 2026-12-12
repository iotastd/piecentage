import type { QueryHeaderProps } from "./QueryHeader.types";
import styles from "./QueryHeader.module.css";

export function QueryHeader({ query }: QueryHeaderProps){
    return(
        <header className={styles.header}>
            <h1 className={styles.query}>
                {query}
            </h1>
        </header>
    );
}