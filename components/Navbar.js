/* components/Navbar.js */
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav__brand">EduConnect</div>
      <ul className="nav__links">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/search">Search</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}


