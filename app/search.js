import { useMemo, useState } from 'react';
import SearchBar from '../components/SearchBar';
import SchoolList from '../components/SchoolList';
import { schools as allSchools } from '../data/schools';

export default function Search() {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('All');
  const [sortKey, setSortKey] = useState('ratingDesc');

  const cities = useMemo(() => ['All', ...new Set(allSchools.map((s) => s.city))], []);

  const filtered = useMemo(() => {
    let result = allSchools.filter(
      (s) =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.courses.join(' ').toLowerCase().includes(query.toLowerCase())
    );

    if (city !== 'All') result = result.filter((s) => s.city === city);

    if (sortKey === 'ratingDesc') result = [...result].sort((a, b) => b.rating - a.rating);
    if (sortKey === 'alphaAsc') result = [...result].sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [query, city, sortKey]);

  return (
    <section>
      <h1>Search Schools</h1>
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        city={city}
        onCityChange={setCity}
        cities={cities}
        sortKey={sortKey}
        onSortKeyChange={setSortKey}
      />
      <SchoolList schools={filtered} />
    </section>
  );
}