import { Toaster as Sonner } from "sonner";
import { MdCheck, MdError } from "react-icons/md";

import { cx } from "@utils";

import styles from "./Toast.module.css";

export function Toast() {
  return (
    <Sonner
      theme="dark"
      position="top-center"
      offset={{ top: "calc(4.5rem + env(safe-area-inset-top, 0px))" }}
      mobileOffset={{ top: "calc(4.5rem + env(safe-area-inset-top, 0px))" }}
      duration={3500}
      visibleToasts={3}
      toastOptions={{
        className: styles.toast,
      }}
      icons={{
        success: <MdCheck className={cx(styles.icon)} />,
        error: <MdError className={cx(styles.icon, styles.error)} />,
      }}
    />
  );
}
