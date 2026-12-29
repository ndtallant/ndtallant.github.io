import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} Nick Tallant</span>
      <p className={styles.tagline}>
        Technology can be impactful, kind, helpful, and fun if we make it so.
      </p>
    </footer>
  );
}
