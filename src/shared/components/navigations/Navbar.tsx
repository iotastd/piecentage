import { cx } from "@utils";
import styles from "./navigation.module.css";
import type { NavbarProps } from "./navigation.types";

export function Navbar({ children, centered = false }: NavbarProps){
    return(
        <nav className={cx(styles.navbar, centered && styles.centered)}>
            { children }
        </nav>
    );
}
