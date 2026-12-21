import { Dialog } from "@base-ui/react/dialog";
import type { ModalProps } from "./Modal.types";
import styles from "./Modal.module.css";

// A general purpose dialog: focus is trapped inside, Escape closes it, and the page behind can't be reached
export function Modal({ open, onOpenChange, title, description, children, footer }: ModalProps){
    return(
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Backdrop className={styles.backdrop} />
                <Dialog.Popup className={styles.popup}>
                    <Dialog.Title className={styles.title}>{title}</Dialog.Title>
                    {description && (
                        <Dialog.Description className={styles.description}>{description}</Dialog.Description>
                    )}
                    {children && <div className={styles.body}>{children}</div>}
                    {footer && <div className={styles.footer}>{footer}</div>}
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
