import Image, { type StaticImageData } from "next/image";
import tamuWatercolor from "../../public/tamu-c-watercolor.png";
import uchicagoWatercolor from "../../public/uchicago-watercolor.png";
import imageStyles from "../feathered-image.module.css";
import styles from "./education.module.css";

function EducationBackgroundImg({ src }: { src: StaticImageData }) {
  return (
    <div className={styles.backdrop}>
      <Image
        src={src}
        alt=""
        sizes="calc(100vw - clamp(48px, 12vw, 176px) + 24px)"
        className={`${styles.image} ${imageStyles.feathered}`}
      />
    </div>
  );
}

function EducationContent({ title, organization, dates, description }: {
  title: string;
  organization: string;
  dates: string;
  description: string;
}) {
  return (
    <div className={styles.content}>
      <h3 className={styles.degreeTitle}>{title}</h3>
      <p className={styles.meta}>
        <span>{organization}</span>
        <span className={styles.dates}>{dates}</span>
      </p>
      <p>{description}</p>
    </div>
  );
}

export default function Education() {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Education</h2>
      <div className={styles.entries}>
        <article data-school="uchicago" className={styles.entry}>
          <EducationBackgroundImg src={uchicagoWatercolor} />
          <EducationContent
            title="M.S. Computational Analysis & Public Policy"
            organization="University of Chicago · Chicago, IL"
            dates="2017–2020"
            description="Studied statistics, computer science, and economics with a focus on public policy and civic technology."
          />
        </article>
        <article data-school="tamu-commerce" className={styles.entry}>
          <EducationBackgroundImg src={tamuWatercolor} />
          <EducationContent
            title="B.S. Liberal Studies in Music & Science"
            organization="Texas A&M University–Commerce · Commerce, TX"
            dates="2013–2017"
            description="Studied performance and music education and developed research skills in social psychology and physics."
          />
        </article>
      </div>
    </section>
  );
}
