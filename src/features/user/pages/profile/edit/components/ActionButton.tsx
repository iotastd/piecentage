import { Button } from "@components";
import styles from "./components.module.css";
import { MdCheck } from "react-icons/md";

export function ActionButton() {
  return (
    <Button
      label="Save changes"
      className={styles.action}
      variant="primary"
      icon={MdCheck}
      iconPosition="right"
    />
  );
}
