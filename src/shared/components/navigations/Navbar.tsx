import styles from "./navigation.module.css";
import type { NavbarProps } from "./navigation.types";

export function Navbar({ children }: NavbarProps){
    return(
        <nav className={styles.navbar}>
            { children }
        </nav>
    );
}