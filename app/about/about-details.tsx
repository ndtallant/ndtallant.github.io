import styles from "./about-details.module.css";
import Education from "./education";
import { experience } from "./resume";

export default function AboutDetails() {
  return (
    <>
      <h1 className={styles.pageTitle}>About Me</h1>
      <section className={styles.section}>
        <h2>Professional Experience</h2>
        <div className={styles.entries}>
          {experience.map(({ title, organization, dates, description }) => (
            <article key={`${organization}-${title}`} className={styles.entry}>
              <h3>{title}</h3>
              <p className={styles.meta}>
                {organization}{dates && ` · ${dates}`}
              </p>
              {typeof description === "string" ? (
                <p>{description}</p>
              ) : (
                <ul className={styles.highlights}>
                  {description.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
      <Education />
    </>
  );
}
