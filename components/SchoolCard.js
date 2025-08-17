import styles from '../styles/SchoolCard.module.css';
import { useRouter } from 'next/navigation';


export default function SchoolCard({ school, index = 0 }) {
  const router = useRouter();
  
  const handleImageError = (e) => {
    e.target.src = '/images/placeholder-school.jpg';
  };

  const handleViewDetails = (id) => {
    router.push(`schools/${id}`);
  }

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className={styles.cardImage}>
        <img 
          src={school.images.main} 
          alt={`${school.name} campus`}
          onError={handleImageError}
          className={styles.image}
        />
        <div className={`${styles.badge} ${styles.badgeOverlay}`}>
          {school.city}
        </div>
      </div>
      
      <div className={styles.cardContent}>
        <div className={styles.cardTop}>
          <h3 className={styles.cardTitle}>{school.name}</h3>
          <p className={styles.cardBlurb}>
            {school.blurb || school.description}
          </p>
          
          {/* Additional Details */}
          <div className={styles.cardDetails}>
            {school.type && (
              <div className={styles.cardDetail}>
                <span className={styles.detailLabel}>Type:</span>
                <span className={styles.detailValue}>{school.type}</span>
              </div>
            )}
            {school.level && (
              <div className={styles.cardDetail}>
                <span className={styles.detailLabel}>Level:</span>
                <span className={styles.detailValue}>{school.level}</span>
              </div>
            )}
            {school.tuition && (
              <div className={styles.cardDetail}>
                <span className={styles.detailLabel}>Tuition:</span>
                <span className={styles.detailValue}>{school.tuition}</span>
              </div>
            )}
            {school.programs && school.programs.length > 0 && (
              <div className={styles.cardDetail}>
                <span className={styles.detailLabel}>Programs:</span>
                <span className={styles.detailValue}>
                  {school.programs.slice(0, 2).join(', ')}
                </span>
              </div>
            )}
          </div>
        </div>
        
        <div className={styles.cardBottom}>
          <button className={`${styles.btn} ${styles.btnPrimary}`} type="button" onClick={() => handleViewDetails(school.id)}>
            View Details
          </button>
          {school.website && (
            <a 
              href={school.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.btnSecondary}`}
            >
              Visit Website
            </a>
          )}
        </div>
      </div>
    </article>
  );
}