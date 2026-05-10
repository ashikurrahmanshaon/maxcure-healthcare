import Link from 'next/link';
import styles from './Services.module.css';

const services = [
  {
    icon: '🩺', color: 'blue',
    title: 'Online Doctor Consultation',
    desc:  'Book instant video appointments with 200+ specialists. Receive digital prescriptions and follow-up care from home.',
    href:  '/services/online-consultation',
  },
  {
    icon: '🔍', color: 'teal',
    title: 'Smart Doctor Catalog',
    desc:  'Search verified doctors by specialty, experience, language, and patient ratings. Filter by availability in seconds.',
    href:  '/doctors',
  },
  {
    icon: '🏠', color: 'green',
    title: 'Home Healthcare',
    desc:  'Schedule doctor home visits, nursing care, lab tests, and ECGs — all delivered to your doorstep.',
    href:  '/services/home-healthcare',
  },
  {
    icon: '🚑', color: 'red',
    title: 'Emergency Ambulance',
    desc:  'Ground, ICU & air ambulance coordination available 24/7 for rapid life-saving response across Bangladesh.',
    href:  '/services/ambulance',
  },
  {
    icon: '✈️', color: 'purple',
    title: 'International Treatment',
    desc:  'End-to-end support for treatment abroad — hospital selection, medical visa guidance & travel coordination.',
    href:  '/services/international-support',
  },
  {
    icon: '📋', color: 'amber',
    title: 'Digital Prescriptions',
    desc:  'Secure, cloud-based medical vault. Access and share prescriptions, reports, and health records anytime.',
    href:  '/services/digital-prescriptions',
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <p className="section-label">What We Offer</p>
            <h2 className="section-heading">Complete Healthcare<br />Under One Platform</h2>
          </div>
          <Link href="/#services" className={styles.viewAll}>View all services →</Link>
        </div>

        <div className={styles.grid}>
          {services.map((srv, i) => (
            <Link
              key={i}
              href={srv.href}
              className={`${styles.card} animate-fade-up delay-${(i % 3) * 100}`}
            >
              <div className={`${styles.cardIconWrap} ${styles[srv.color]}`}>
                {srv.icon}
              </div>
              <div className={styles.cardTitle}>{srv.title}</div>
              <div className={styles.cardDesc}>{srv.desc}</div>
              <div className={styles.cardLink}>Learn more →</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
