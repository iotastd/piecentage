import { NavLink } from "react-router";
import { cx } from "@utils";
import styles from "./navigation.module.css";
import type { NavigatorProps } from "./navigation.types";

export function Navigator({
    id,
    to,
    onClick,
    icons= [],
    label,
    className = "",
    lead = false,
    active = false,
}: NavigatorProps){
    const [IconInactive, IconActive] = icons;

    const classes = (isActive: boolean) => cx(
        styles.navigator,
        isActive && styles.active,
        lead && styles.lead,
        styles[className]
    );

    const body = (
        <span className={styles.body}>
            {IconInactive && <IconInactive className={cx(styles.icon, styles.inactive)} />}
            {IconActive && <IconActive className={cx(styles.icon, styles.active)} />}
            {label && (
                <strong className={styles.label}>
                    {label}
                </strong>
            )}
        </span>
    );

    if(to){
        return(
            <NavLink id={id} to={to} onClick={onClick} className={e => classes(e.isActive || active)}>
                {body}
            </NavLink>
        );
    }

    if(onClick){
        return(
            <button id={id} type="button" onClick={onClick} aria-pressed={active} className={classes(active)}>
                {body}
            </button>
        );
    }

    return(
        <span id={id} className={classes(active)}>
            {body}
        </span>
    );
}
