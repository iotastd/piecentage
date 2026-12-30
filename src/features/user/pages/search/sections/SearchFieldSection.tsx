import type React from "react";

import { Field } from "@components";

import styles from "./sections.module.css";

interface SearchFieldSectionProps {
  setTerm: React.Dispatch<React.SetStateAction<string>>;
}
export function SearchFieldSection({ setTerm }: SearchFieldSectionProps) {
  return (
    <section
      id="section-search-field"
      className={styles.search}
    >
      <Field
        id="user-search"
        placeholder="Search by their username"
        autoCapitalize="off"
        autoComplete="off"
        max={20}
        onChange={(event) => setTerm(event.target.value)}
      />
    </section>
  );
}
