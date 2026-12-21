import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { Button, ConfirmDialog, Field, Modal, toast } from "@components";
import type { ApiUser } from "@types";
import { useLogout } from "@features/auth/hooks";
import { userApi } from "@features/user/api";
import { messageOf } from "@features/user/hooks";
import styles from "./edit.module.css";

export function DataControls({ user }: { user: ApiUser }){
    const navigate = useNavigate();
    const logout = useLogout();
    const [asking, setAsking] = useState(false);
    const [password, setPassword] = useState("");

    const download = useMutation({
        mutationFn: userApi.exportData,
        onSuccess: data => {
            const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
            const link = document.createElement("a");

            link.href = url;
            link.download = "piecentage-data.json";
            link.click();
            URL.revokeObjectURL(url);
        },
        onError: error => toast.error(messageOf(error)),
    });

    const remove = useMutation({
        mutationFn: () => userApi.deleteAccount(user.isGuest ? undefined : password),
        onSuccess: () => {
            setAsking(false);
            toast.success("Your account was deleted");
            logout.reset();
            navigate("/", { replace: true });
            window.location.reload();
        },
    });

    return(
        <div className={styles.stack}>
            <Button label="Download my data" disabled={download.isPending} onClick={() => download.mutate()} />
            <Button label="Delete my account" onClick={() => setAsking(true)} />
            {user.isGuest ? (
                <ConfirmDialog
                    open={asking}
                    onOpenChange={setAsking}
                    title="Delete this guest account?"
                    description="Your games and stats will be erased for good."
                    confirmLabel="Delete"
                    danger
                    pending={remove.isPending}
                    onConfirm={() => remove.mutate()}
                />
            ) : (
                <Modal
                    open={asking}
                    onOpenChange={setAsking}
                    title="Delete your account?"
                    description="Your profile, games and stats will be erased for good. Enter your password to confirm."
                    footer={
                        <>
                        <Button label="Cancel" onClick={() => setAsking(false)} />
                        <Button label="Delete" variant="primary" disabled={remove.isPending || !password} onClick={() => remove.mutate()} />
                        </>
                    }
                >
                    <Field label="Password" type="password" autoComplete="current-password" max={128} onChange={event => setPassword(event.target.value)} error={remove.error ? messageOf(remove.error) : undefined} />
                </Modal>
            )}
        </div>
    );
}
