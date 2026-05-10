import Link from 'next/link';
import styles from './Ambulance.module.css';

const types = [
  { icon: '🚑', title: 'Ground Ambulance',  desc: 'Rapid dispatch for medical emergencies' },
  { icon: '🏥', title: 'ICU Ambulance',     desc: 'Mobile critical care unit equipped' },
  { icon: '🚁', title: 'Air Ambulance',     desc: 'Inter-city & international transfers' },
  { icon: '🔄', title: 'Hospital Transfer', desc: 'Safe inter-facility patient transport' },
];

export default function Ambulance() {
  return (
    <section id="ambulance" className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          {/* Header */}
          <div className={styles.header}>
            <p className="section-label">Emergency Services</p>
            <h2 className="section-heading" style={{ color: '#fff' }}>
              24/7 Emergency Ambulance<br />
              <span style={{ color: '#f87171' }}>When Every Second Counts</span>
            </h2>
            <p className={styles.desc}>
              Fast-response ambulance coordination across Bangladesh — ground, ICU, and air ambulance services available around the clock.
            </p>
          </div>

          {/* Service Cards */}
          <div className={styles.grid}>
            {types.map((t, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.cardIcon}>{t.icon}</div>
                <h4 className={styles.cardTitle}>{t.title}</h4>
                <p className={styles.cardDesc}>{t.desc}</p>
              </div>
            ))}
          </div>

          {/* Emergency CTA */}
          <div className={styles.cta}>
            <div className={styles.ctaText}>
              <div className={styles.pulseWrap}>
                <span className={styles.pulse}></span>
                <span className={styles.pulseDot}></span>
              </div>
              <span>Available 24/7 — average dispatch time under <strong>8 minutes</strong></span>
            </div>
            <div className={styles.ctaBtns}>
              <a href="tel:01966453678" className="btn btn-danger btn-lg">
                📞 Call Emergency: 01966-453678
              </a>
              <Link href="/services/ambulance" className="btn btn-secondary btn-lg">
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
