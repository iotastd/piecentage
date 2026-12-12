import { NavLink, useLocation } from "react-router";
import styles from "./navigation.module.css";
import type { NavigatorProps } from "./navigation.types";

export function Navigator({
    to,
    onClick,
    icons= [],
    label,
    className = "",
    lead = false,
}: NavigatorProps){
    const location = useLocation();
    const [IconInactive, IconActive] = icons;

    return(
        <NavLink to={to ?? location} onClick={onClick} className={
            e =>  `
                ${styles.navigator}
                ${e.isActive && to && styles.active}
                ${lead && styles.lead}
                ${styles[className]}
            `
        }>
            <span className={styles.body}>
                {IconInactive && <IconInactive className={`
                    ${styles.icon}
                    ${styles.inactive}
                `} />}
                {IconActive && <IconActive className={`
                    ${styles.icon}
                    ${styles.active}
                `} />}
                {label && (
                    <strong className={styles.label}>
                        {label}
                    </strong>
                )}
            </span>
        </NavLink>
    );
}