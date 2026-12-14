import { NavLink } from "react-router";
import { cx } from "@utils";
import styles from "./navigations.module.css";
import type { NavigatorProps } from "./navigations.types";

export function Navigator({
    id,
    to,
    onClick,
    icons = [],
    label,
    className = "",
    lead = false,
    active = false,
    pressed,
    role,
    ariaLabel,
    title,
    variant = "default",
    ...buttonProps
}: NavigatorProps){
    const [IconInactive, IconActive] = icons;
    const tooltip = title ?? ariaLabel ?? label;

    const classes = (isActive: boolean) => cx(
        styles.navigator,
        isActive && styles.active,
        lead && styles.lead,
        className && styles[className],
        styles[variant]
    );

    const body = (
        <span className={styles.body}>
            {IconInactive && <IconInactive className={cx(styles.icon, styles.inactive)} aria-hidden="true" />}
            {IconActive && <IconActive className={cx(styles.icon, styles.active)} aria-hidden="true" />}
            {label && (
                <strong className={styles.label}>
                    {label}
                </strong>
            )}
        </span>
    );

    if(to){
        return(
            <NavLink
                id={id}
                to={to}
                onClick={onClick}
                aria-label={ariaLabel}
                title={tooltip}
                className={e => classes(e.isActive || active)}
            >
                {body}
            </NavLink>
        );
    }

    if(onClick){
        return(
            <button
                {...buttonProps}
                id={id}
                type="button"
                role={role}
                aria-label={ariaLabel}
                aria-selected={role === "tab" ? active : undefined}
                aria-pressed={role === "tab" ? undefined : pressed}
                title={tooltip}
                onClick={onClick}
                className={classes(active)}
            >
                {body}
            </button>
        );
    }

    return(
        <span id={id} title={tooltip} className={classes(active)}>
            {body}
        </span>
    );
}
