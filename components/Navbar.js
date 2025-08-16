import Link from 'next/link';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>French School Finder</div>
      <div className={styles.links}>
        <Link href="/">Home</Link>
        <Link href="/search">Search</Link>
        <Link href="/favorites">Favorites</Link>
      </div>
    </nav>
  );
}