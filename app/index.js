import Link from 'next/link';

export default function Home() {
  return (
    <section>
      <h1>French Language School Finder</h1>
      <p>Search, compare, and save French language schools by city, courses, and rating.</p>
      <p>
        Get started on the <Link href="/search">Search</Link> page or review your{' '}
        <Link href="/favorites">Favorites</Link>.
      </p>
    </section>
  );
}