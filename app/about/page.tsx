import type { Metadata } from "next";
import Education from "./education";
import styles from "./page.module.css";
import { experience } from "./resume";

export const metadata: Metadata = {
  title: "About — Nick Tallant",
};

export default function AboutPage() {
  return (
    <>
      <section>
        <h2 className={styles.sectionTitle}>Professional Experience</h2>
        <ol className={styles.entries} role="list">
          {experience.map(({ title, dates, organization, description }) => (
            <li key={`${organization}-${title}`} className={styles.entry}>
              <h3>{title}</h3>
              {dates && <p className={styles.meta}>{dates}</p>}
              <p className={styles.meta}>{organization}</p>
              {typeof description === "string" ? (
                <p>{description}</p>
              ) : (
                <ul className={styles.highlights}>
                  {description.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>
      <Education />
    </>
  );
}
