"use client";

import styles from "./page.module.css";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = isDark ? "light" : "dark";

    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The toggle still works for this page if storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      className={styles.themeToggle}
      aria-label="Toggle light or dark mode"
      title="Toggle light or dark mode"
      onClick={toggleTheme}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path className={styles.moonIcon} d="M20.8 15.1A9 9 0 0 1 8.9 3.2 9 9 0 1 0 20.8 15.1Z" />
        <g className={styles.sunIcon}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </g>
      </svg>
    </button>
  );
}
