import Link from 'next/link';
import Image from 'next/image';
import styles from './Doctors.module.css';

const features = [
  { icon: '🔍', text: 'Search by specialty, symptoms & language' },
  { icon: '⭐', text: 'Verified credentials & patient ratings' },
  { icon: '📅', text: 'Real-time availability & instant booking' },
  { icon: '💬', text: 'Secure messaging before and after consult' },
  { icon: '📁', text: 'Full medical record sharing in one click' },
];

export default function Doctors() {
  return (
    <section id="doctors" className={styles.section}>
      <div className="container">
        <div className={styles.split}>
          {/* Image */}
          <div className={`${styles.imageCol} animate-fade-up`}>
            <div className={styles.imageWrapper}>
              <Image
                src="/doctor.png"
                alt="Maxcure specialist doctor"
                fill
                className={styles.img}
              />
            </div>
            {/* Floating badge */}
            <div className={styles.badge}>
              <span className={styles.badgeNum}>200+</span>
              <span className={styles.badgeText}>Verified<br/>Specialists</span>
            </div>
          </div>

          {/* Content */}
          <div className={`${styles.content} animate-fade-up delay-200`}>
            <p className="section-label">Doctor Catalog</p>
            <h2 className="section-heading">
              Find the Right Doctor<br />
              <span className="text-gradient">In Under 60 Seconds</span>
            </h2>
            <p className={styles.desc}>
              Our intelligent search engine matches you with the best specialist based on your condition, budget, location, and language — then lets you book instantly.
            </p>

            <ul className={styles.features}>
              {features.map((f, i) => (
                <li key={i} className={styles.featureItem}>
                  <span className={styles.featureIcon}>{f.icon}</span>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            <Link href="/services/doctor-catalog" className="btn btn-primary" style={{ marginTop: '2rem' }}>
              Browse Doctor Catalog →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
