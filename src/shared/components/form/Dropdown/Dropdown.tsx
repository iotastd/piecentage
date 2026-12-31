import { Menu } from "@base-ui/react/menu";
import { Link } from "@tanstack/react-router";

import { cx } from "@utils";

import styles from "./Dropdown.module.css";

export const Dropdown = Menu.Root;
export const DropdownTrigger = Menu.Trigger;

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
}: React.ComponentProps<typeof Menu.Item> & { to: string }) {
  return (
    <Menu.Item
      {...props}
      className={styles.item}
      render={<Link to={to} />}
    />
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
