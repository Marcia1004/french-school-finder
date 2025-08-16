import styles from '../styles/SchoolList.module.css';
import SchoolCard from './SchoolCard';

export default function SchoolList({ schools }) {
  if (!schools || schools.length === 0) {
    return <p>No schools found.</p>;
  }
  return (
    <div className={styles.grid}>
      {schools.map((s) => (
        <SchoolCard key={s.id} school={s} />
      ))}
    </div>
  );
}