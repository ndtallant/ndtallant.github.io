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
      <div className={styles.degreeDetails}>
        <header className={styles.degreeHeader}>
          <h3 className={styles.degreeTitle}>{title}</h3>
          <p className={styles.meta}>
            <span>{organization}</span>
            <span className={styles.dates}>{dates}</span>
          </p>
        </header>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section className={styles.section}>
      <div className={styles.entries}>
        <article data-school="uchicago" className={styles.entry}>
          <EducationBackgroundImg src={uchicagoWatercolor} />
          <EducationContent
            title="M.S. Computational Analysis & Public Policy"
            organization="University of Chicago · Chicago, IL"
            dates="2017–2020"
            description="While studying at both the University of Chicago’s Harris School of Public Policy and Department of Computer Science, I dove into statistics, computer science, and economics, particularly with a lens on public policy and civic technology. This is where I developed computational thinking and how to assess systems that aren’t always predictable. It was a lot of fun!"
          />
        </article>
        <article data-school="tamu-commerce" className={styles.entry}>
          <EducationBackgroundImg src={tamuWatercolor} />
          <EducationContent
            title="B.S. Liberal Studies in Music & Science"
            organization="Texas A&M University–Commerce · Commerce, TX"
            dates="2013–2017"
            description="While I spent many hours learning and playing percussion instruments, I was secretly learning how to break down problems. In addition to percussion ensembles and Jazz band, I dedicated a lot of time to four mallet solo marimba, orchestral percussion, and playing the drumset. Intermixed with this was research training in social psychology and physics."
          />
        </article>
      </div>
    </section>
  );
}
