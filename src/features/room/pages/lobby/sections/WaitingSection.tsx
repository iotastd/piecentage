import { MdGroupOff } from "react-icons/md";

import { PageHeader } from "@components";

import styles from "./sections.module.css";

export function WaitingSection() {
  return (
    <section
      id="section-waiting"
      className={styles.notEnough}
    >
      <PageHeader
        IconComponent={MdGroupOff}
        subtitle="Not enough players"
      />
    </section>
  );
}
