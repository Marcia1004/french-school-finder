"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "../../../styles/SchoolDetails.module.css";

export default function SchoolDetails() {
  const params = useParams();
  const { id } = params;
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  async function fetchSchools() {
    try {
      setLoading(true);
      const response = await fetch("/data/schools.json");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setSchools(data.schools);
      console.log(data);
    } catch (error) {
      console.error("Error fetching schools:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSchools();
  }, []);

  // Find the school by ID
  const school = schools.find((s) => String(s.id) === String(id));

  if (loading)
    return <div className={styles.loading}>Loading school details...</div>;
  if (error) return <div className={styles.loading}>Error: {error}</div>;
  if (!school && !loading)
    return <div className={styles.loading}>School not found</div>;

  const allImages = [school.images.main, ...school.images.gallery];

  return (
    <div className={styles.container}>
      {/* Back Navigation */}
      <div className={styles.backNav}>
        <Link href="/" className={styles.backLink}>
          ← Back
        </Link>
      </div>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.imageGallery}>
          <div className={styles.mainImage}>
            <img
              src={allImages[activeImageIndex]}
              alt={school.name}
              className={styles.heroImage}
            />
            <div className={styles.ratingBadge}>
              ⭐ {school.rating.overall} ({school.rating.totalReviews} reviews)
            </div>
          </div>

          <div className={styles.thumbnails}>
            {allImages.map((image, index) => (
              <button
                key={index}
                className={`${styles.thumbnail} ${
                  index === activeImageIndex ? styles.thumbnailActive : ""
                }`}
                onClick={() => setActiveImageIndex(index)}
              >
                <img src={image} alt={`${school.name} view ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.schoolHeader}>
            <div className={styles.titleSection}>
              <h1 className={styles.schoolName}>{school.name}</h1>
              <p className={styles.shortName}>{school.shortName}</p>
              <div className={styles.location}>
                📍 {school.city}, {school.province}
              </div>
              <div className={styles.established}>
                Est. {school.established} • {school.accreditation}
              </div>
            </div>

            <div className={styles.actionButtons}>
              <a
                href={school.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.websiteBtn}
              >
                Visit Website
              </a>
            </div>
          </div>

          {/* Quick Stats */}
          <div className={styles.quickStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>
                {school.teacherInfo.totalTeachers}
              </span>
              <span className={styles.statLabel}>Teachers</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>
                {school.studentInfo.classSize.average}
              </span>
              <span className={styles.statLabel}>Avg Class Size</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>
                {school.teacherInfo.averageExperience}y
              </span>
              <span className={styles.statLabel}>Avg Experience</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{school.courses.length}</span>
              <span className={styles.statLabel}>Course Types</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Courses Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Available Courses</h2>
          <div className={styles.coursesGrid}>
            {school.courses.map((course, index) => (
              <div key={index} className={styles.courseCard}>
                <h3 className={styles.courseName}>{course.name}</h3>
                <div className={styles.courseDetails}>
                  <div className={styles.courseDetail}>
                    <span className={styles.detailLabel}>Level:</span>
                    <span className={styles.detailValue}>{course.level}</span>
                  </div>
                  <div className={styles.courseDetail}>
                    <span className={styles.detailLabel}>Duration:</span>
                    <span className={styles.detailValue}>
                      {course.duration}
                    </span>
                  </div>
                  <div className={styles.courseDetail}>
                    <span className={styles.detailLabel}>Schedule:</span>
                    <span className={styles.detailValue}>
                      {course.schedule}
                    </span>
                  </div>
                  <div className={styles.courseDetail}>
                    <span className={styles.detailLabel}>Price:</span>
                    <span className={styles.price}>
                      ${course.price} {course.currency}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Programs & Features */}
        <div className={styles.twoColumnLayout}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Programs Offered</h2>
            <div className={styles.tagList}>
              {school.programs.map((program, index) => (
                <span key={index} className={styles.tag}>
                  {program}
                </span>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Special Features</h2>
            <div className={styles.tagList}>
              {school.specialFeatures.map((feature, index) => (
                <span key={index} className={styles.tag}>
                  {feature}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Facilities */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Facilities</h2>
          <div className={styles.facilitiesList}>
            {school.facilities.map((facility, index) => (
              <div key={index} className={styles.facilityItem}>
                ✓ {facility}
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Schedule */}
        <div className={styles.twoColumnLayout}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Contact Information</h2>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <strong>Address:</strong>
                <br />
                {school.address.street}
                <br />
                {school.address.city}, {school.address.province}{" "}
                {school.address.postalCode}
              </div>
              <div className={styles.contactItem}>
                <strong>Phone:</strong> {school.contact.phone}
              </div>
              <div className={styles.contactItem}>
                <strong>Email:</strong> {school.contact.email}
              </div>
              <div className={styles.socialLinks}>
                {school.contact.socialMedia.facebook && (
                  <a
                    href={`https://facebook.com/${school.contact.socialMedia.facebook}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>
                )}
                {school.contact.socialMedia.instagram && (
                  <a
                    href={`https://instagram.com/${school.contact.socialMedia.instagram.replace(
                      "@",
                      ""
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                )}
                {school.contact.socialMedia.twitter && (
                  <a
                    href={`https://twitter.com/${school.contact.socialMedia.twitter.replace(
                      "@",
                      ""
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Twitter
                  </a>
                )}
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Hours</h2>
            <div className={styles.schedule}>
              <div className={styles.scheduleItem}>
                <strong>Weekdays:</strong> {school.schedule.weekdays}
              </div>
              <div className={styles.scheduleItem}>
                <strong>Saturdays:</strong> {school.schedule.saturdays}
              </div>
              <div className={styles.scheduleItem}>
                <strong>Sundays:</strong> {school.schedule.sundays}
              </div>
              <div className={styles.nextIntake}>
                <strong>Next Intake:</strong>{" "}
                {new Date(school.nextIntakeDate).toLocaleDateString()}
              </div>
            </div>
          </section>
        </div>

        {/* Rating Breakdown */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Ratings</h2>
          <div className={styles.ratingBreakdown}>
            {Object.entries(school.rating.breakdown).map(
              ([category, rating]) => (
                <div key={category} className={styles.ratingItem}>
                  <span className={styles.ratingCategory}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </span>
                  <div className={styles.ratingBar}>
                    <div
                      className={styles.ratingFill}
                      style={{ width: `${(rating / 5) * 100}%` }}
                    ></div>
                  </div>
                  <span className={styles.ratingValue}>{rating}</span>
                </div>
              )
            )}
          </div>
        </section>

        {/* Testimonials */}
        {school.testimonials && school.testimonials.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Student Testimonials</h2>
            <div className={styles.testimonials}>
              {school.testimonials.map((testimonial, index) => (
                <div key={index} className={styles.testimonial}>
                  <div className={styles.testimonialHeader}>
                    <span className={styles.studentName}>
                      {testimonial.student}
                    </span>
                    <div className={styles.testimonialRating}>
                      {"⭐".repeat(testimonial.rating)}
                    </div>
                  </div>
                  <p className={styles.testimonialComment}>
                    "{testimonial.comment}"
                  </p>
                  <span className={styles.testimonialCourse}>
                    - {testimonial.course}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
