import { InputOTP } from "@components";
import type { CodeFieldProps } from "./CodeField.types";
import styles from "./CodeField.module.css";
import { FaPlay } from "react-icons/fa";

export function CodeField({ onChange, onClick, onComplete }: CodeFieldProps) {
    return (
        <div className={styles.field}>
        <InputOTP
            id="room-join-code"
            name="room-join"
            maxLength={6}
            onChange={onChange}
            onComplete={onComplete}
            inputMode="text"
            autoCapitalize="characters"
            autoComplete="off"
            aria-label="Room code"
            className={styles.input}
            title="Enter room code to join."
        />
            <button
                type="button"
                onClick={onClick}
                className={styles.action}
                title="Click to join room by code."
            >
                <FaPlay className={styles.icon} />
            </button>
        </div>
    );
}