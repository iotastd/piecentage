import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdHelp } from "react-icons/md";
import { useState } from "react";

import { Modal } from "@components";

import styles from "./SocialFooter.module.css";

export function SocialFooter() {
  const [helpModal, setHelpModal] = useState<boolean>(false);

  return (
    <footer className={styles.footer}>
      <a
        href="https://instagram.com/asmingtm"
        aria-label="Instagram"
        className={styles.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaInstagram className={styles.icon} />
      </a>
      <a
        href="https://github.com/asmingtm"
        aria-label="GitHub"
        className={styles.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaGithub className={styles.icon} />
      </a>
      <a
        href="https://linkedin.com/in/asmingtm"
        aria-label="LinkedIn"
        className={styles.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedin className={styles.icon} />
      </a>
      <button
        type="button"
        aria-label="How to play"
        className={styles.link}
        onClick={() => setHelpModal((pre) => !pre)}
      >
        <MdHelp className={styles.icon} />
      </button>
      <Modal
        title="How to play?"
        description="You get a piechart and you guess it's actual proportions."
        open={helpModal}
        onOpenChange={setHelpModal}
        children={<HowToPlayPage />}
      />
    </footer>
  );
}

export function HowToPlayPage() {
  return (
    <main className={styles.page}>
      <section className={styles.section}>
        <h2 className={styles.title}>1. Read the question</h2>
        <p className={styles.summary}>
          Each round presents a question with multiple categories.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>2. Slice the pie</h2>
        <p className={styles.summary}>
          Drag the boundaries of the pie chart to adjust each slice to what you think
          the real proportions are.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>3. Lock it in</h2>
        <p className={styles.summary}>
          Once you're happy with your guess, lock it in to reveal the actual
          proportions.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>4. Results</h2>
        <p className={styles.summary}>
          The closer your piechart is to the actual piechart, the higher you will score.
        </p>
      </section>
    </main>
  );
}
