import { AlertDialog } from "@base-ui/react/alert-dialog";
import { cx } from "@utils";
import type { ConfirmDialogProps } from "./ConfirmDialog.types";
import styles from "./ConfirmDialog.module.css";

// Asks before something that can't be undone. Unlike a normal dialog it can't be dismissed by clicking outside.
export function ConfirmDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel,
    cancelLabel = "Cancel",
    danger = false,
    pending = false,
    onConfirm,
}: ConfirmDialogProps){
    return(
        <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
            <AlertDialog.Portal>
                <AlertDialog.Backdrop className={styles.backdrop} />
                <AlertDialog.Popup className={styles.popup}>
                    <AlertDialog.Title className={styles.title}>{title}</AlertDialog.Title>
                    {description && (
                        <AlertDialog.Description className={styles.description}>{description}</AlertDialog.Description>
                    )}
                    <div className={styles.footer}>
                        <AlertDialog.Close className={cx(styles.action, styles.cancel)} disabled={pending}>
                            {cancelLabel}
                        </AlertDialog.Close>
                        <button
                            type="button"
                            className={cx(styles.action, danger ? styles.danger : styles.confirm)}
                            disabled={pending}
                            onClick={onConfirm}
                        >
                            {confirmLabel}
                        </button>
                    </div>
                </AlertDialog.Popup>
            </AlertDialog.Portal>
        </AlertDialog.Root>
    );
}
