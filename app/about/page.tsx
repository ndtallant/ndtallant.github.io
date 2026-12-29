import type { Metadata } from "next";
import sharedStyles from "../page.module.css";
import CompanyExperience from "./company-experience";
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
        <div className={styles.entries}>
          {experience.map((company) => (
            <CompanyExperience key={company.name} {...company} />
          ))}
        </div>
      </section>
      <Education />
</>
  );
}
