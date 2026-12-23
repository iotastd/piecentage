import { Button } from "@components";
import styles from "./sections.module.css"
import { cx } from "@utils";
import { MdReport } from "react-icons/md";

interface UserProfileActionsSectionProps{
    ownProfile: boolean;
}
export function UserProfileActionsSection({ ownProfile }: UserProfileActionsSectionProps){
    return(
        <section id="section-user-profile-actions" className={styles.actions}>
            {ownProfile ? (
                <Button
                    label="Edit profile"
                    className={cx(styles.action, styles.edit)}
                />
            ) : (
                <>
                <Button
                    label="Add friend"
                    variant="primary"
                    className={cx(styles.action, styles.add)}
                />
                <Button
                    icon={MdReport}
                    className={cx(styles.action, styles.report)}
                />
                </>
            )}
        </section>
    );
}