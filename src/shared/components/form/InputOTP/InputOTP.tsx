import { OTPInput } from "input-otp";
import type { InputOTPProps } from "./InputOTP.types";
import styles from "./InputOTP.module.css";

export function InputOTP(props: InputOTPProps) {
    return (
        <OTPInput
            {...props}
            containerClassName={styles.container}
            render={({ slots }) => (
                <div className={styles.slots}>
                    {slots.map((slot, index) => (
                        <div
                            key={index}
                            className={styles.slot}
                            data-active={slot.isActive}
                        >
                            {slot.char}
                        </div>
                    ))}
                </div>
            )}
        />
    );
}