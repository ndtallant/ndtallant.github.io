import styles from "./page.module.css";
import type { CompanyEntry, RoleEntry } from "./resume";

function RoleExperience({ title, dates, description }: RoleEntry) {
  return (
    <div className={styles.role}>
      <h4>{title}</h4>
      {dates && <p className={styles.meta}>{dates}</p>}
      {typeof description === "string" ? (
        <p>{description}</p>
      ) : (
        <ul className={styles.highlights}>
          {description.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      )}
    </div>
  );
}

export default function CompanyExperience({ name, location, dates, roles }: CompanyEntry) {
  const details = [location, dates].filter(Boolean).join(" · ");

  return (
    <article className={styles.entry}>
      <h3>{name}</h3>
      {details && <p className={styles.meta}>{details}</p>}
      <div className={styles.roles}>
        {roles.map((role) => <RoleExperience key={role.title} {...role} />)}
      </div>
    </article>
  );
}
