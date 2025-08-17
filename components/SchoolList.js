/* components/Schoollist.js */
"use client";
import SchoolCard from "./SchoolCard";

export default function SchoolList({ schools }) {
  if (!schools || schools.length === 0) {
    return <p style={{ color: "#9aa4ad" }}>No schools found.</p>;
  }
  return (
    <div className="cards">
      {schools.map((s, i) => (
        <div key={s.id} style={{ animationDelay: `${i * 90}ms` }}>
          <SchoolCard school={s} />
        </div>
      ))}
    </div>
  );
}



