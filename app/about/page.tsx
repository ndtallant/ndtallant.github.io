import type { Metadata } from "next";
import styles from "../page.module.css";
import AboutDetails from "./about-details";

export const metadata: Metadata = {
  title: "About — Nick Tallant",
};

export default function AboutPage() {
  return (
    <div className={styles.about}>
      <AboutDetails />
    </div>
  );
}
