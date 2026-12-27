import type { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "About — Nick Tallant",
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <main className={styles.about}>
        <h1>About Me</h1>
        <p>
          I&apos;m Nick Tallant, a software engineer who builds tools and systems
          for social good. I currently manage the AI platform engineering team
          at Turquoise.
        </p>
        <Link href="/" className={styles.aboutLink}>
          Back to Home
        </Link>
      </main>
    </div>
  );
}
