import { Menu } from "@base-ui/react/menu";
import styles from "./DropdownMenu.module.css";

export const DropdownMenu = Menu.Root;
export const DropdownMenuTrigger = Menu.Trigger;
export const DropdownMenuPortal = Menu.Portal;
export const DropdownMenuGroup = Menu.Group;
export const DropdownMenuGroupLabel = Menu.GroupLabel;

export function DropdownMenuContent(
    props: React.ComponentProps<typeof Menu.Popup>
) {
    return (
        <Menu.Portal>
            <Menu.Positioner className={styles.positioner} sideOffset={6}>
                <Menu.Popup {...props} className={styles.content} />
            </Menu.Positioner>
        </Menu.Portal>
    );
}

export function DropdownMenuItem(
    props: React.ComponentProps<typeof Menu.Item>
) {
    return <Menu.Item {...props} className={styles.item} />;
}

export function DropdownMenuSeparator(
    props: React.ComponentProps<typeof Menu.Separator>
) {
    return <Menu.Separator {...props} className={styles.separator} />;
}