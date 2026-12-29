import Image from "next/image";
import Link from "next/link";
import imageStyles from "./feathered-image.module.css";
import styles from "./page.module.css";

export default function Home() {
  return (
    <section id="intro-section" className={styles.intro}>
      <div className={styles.introCopy}>
        <h1>Hey, I&apos;m Nick</h1>
        <p>
          I&apos;m a software engineer centered around building tools and systems for social good.
          Right now I&apos;m Engineering Manager of the AI platform at Turquoise—a company eliminating the financial complexity of healthcare.
        </p>
        <Link href="/about" className={styles.aboutLink}>
          More About Me <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className={styles.portraitWrap}>
        <div className={styles.imageFrame}>
          <Image
            src="/me-paper.png"
            alt="Watercolor portrait of me."
            fill
            preload
            sizes="(max-width: 403px) calc(100vw - 48px), 355px"
            className={`${imageStyles.feathered} ${styles.portrait}`}
          />
        </div>
      </div>
    </section>
  );
}
