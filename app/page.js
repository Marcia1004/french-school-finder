"use client";

import { useEffect, useState } from "react";
import PostList from "../components/PostList.jsx";
import SchoolCard from "@/components/SchoolCard.js";

export default function HomePage() {
  const [schools, setSchools] = useState([]);

  async function fetchSchools() {
    try {
      const response = await fetch("/data/schools.json"); // Fixed path
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setSchools(data.schools);
      console.log(data);
    } catch (error) {
      console.error("Error fetching schools:", error);
    }
  }

  useEffect(() => {
    fetchSchools();
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__content">
          <h1 className="hero__title">Find the Best French School</h1>
          <p className="hero__subtitle">
            Compare top programs across Canada—Toronto, Montréal, Vancouver, and
            more. Elegant design, fast navigation, clear decisions.
          </p>
        </div>
      </section>

      {/* CARDS */}
      <section className="section">
        <header className="section__header">
          <h2 className="section__title">Featured Canadian Schools</h2>
          <p className="section__desc">
            Curated options to start your search with confidence.
          </p>
        </header>

        <div className="cards">
          {schools.map((school, index) => (
            <SchoolCard key={school.id} school={school} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}
