import { useRef, useEffect, type Dispatch, type SetStateAction } from "react";

import { Field } from "@components";

import styles from "./sections.module.css";

interface SearchFieldSectionProps {
  setTerm: Dispatch<SetStateAction<string>>;
}

export function SearchFieldSection({ setTerm }: SearchFieldSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <section
      id="section-search-field"
      className={styles.search}
    >
      <Field
        ref={inputRef}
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
