import Link from "next/link";

export default function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <Link href="/" aria-label="Home">
          NT
        </Link>
      </nav>
    </header>
  );
}
