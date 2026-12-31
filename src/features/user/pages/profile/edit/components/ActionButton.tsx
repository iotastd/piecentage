import { MdCheck } from "react-icons/md";

import { Button } from "@components";

import styles from "./components.module.css";

interface ActionButtonProps {
  disabled: boolean;
  onClick: () => void;
}

export function ActionButton({ disabled, onClick }: ActionButtonProps) {
  return (
    <Button
      label="Save changes"
      disabled={disabled}
      onClick={onClick}
      className={styles.action}
      variant="primary"
      icon={MdCheck}
      iconPosition="right"
    />
  );
}
