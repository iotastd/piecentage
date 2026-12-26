import { Menu } from "@base-ui/react/menu";
import styles from "./Dropdown.module.css";
import { cx } from "@utils";
import { NavLink, type To } from "react-router";

export const Dropdown = Menu.Root;
export const DropdownTrigger = Menu.Trigger;
export const DropdownPortal = Menu.Portal;
export const DropdownGroup = Menu.Group;
export const DropdownGroupLabel = Menu.GroupLabel;

export function DropdownContent(props: React.ComponentProps<typeof Menu.Popup>) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        className={styles.positioner}
        sideOffset={6}
      >
        <Menu.Popup
          {...props}
          className={styles.content}
        />
      </Menu.Positioner>
    </Menu.Portal>
  );
}
export function DropdownDangerItem(props: React.ComponentProps<typeof Menu.Item>) {
  return (
    <Menu.Item
      {...props}
      className={cx(styles.item, styles.danger)}
    />
  );
}
export function DropdownItem(props: React.ComponentProps<typeof Menu.Item>) {
  return (
    <Menu.Item
      {...props}
      className={styles.item}
    />
  );
}
export function DropdownLink({
  to,
  ...props
}: React.ComponentProps<typeof Menu.Item> & { to: To }) {
  return (
    <NavLink to={to}>
      <Menu.Item
        {...props}
        className={styles.item}
      />
    </NavLink>
  );
}

export function DropdownSeparator(props: React.ComponentProps<typeof Menu.Separator>) {
  return (
    <Menu.Separator
      {...props}
      className={styles.separator}
    />
  );
}
