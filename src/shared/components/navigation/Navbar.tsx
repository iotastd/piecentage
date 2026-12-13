import { cx } from "@utils";
import styles from "./Navigation.module.css";
import type { NavbarProps } from "./Navigation.types";

export function Navbar({ children, centered = false, ariaLabel, role }: NavbarProps){
    const className = cx(styles.navbar, centered && styles.centered);

    if(role === "tablist"){
        return(
            <div className={className} role="tablist" aria-label={ariaLabel}>
                {children}
            </div>
        );
    }

    return(
        <nav className={className} aria-label={ariaLabel}>
            {children}
        </nav>
    );
}
