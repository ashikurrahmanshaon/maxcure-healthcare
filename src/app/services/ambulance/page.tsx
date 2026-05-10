import styles from '../ServicePage.module.css';

export default function AmbulanceService() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent} animate-fade-in`}>
          <div className={styles.icon} style={{fontSize: '4rem', background: 'transparent'}}>🚑</div>
          <h1 className={styles.title}>Emergency <span className="text-gradient">Ambulance</span></h1>
          <p className={styles.desc}>
            Fast-response emergency transportation. Providing critical care, ICU facilities, and air transfers when every second counts.
          </p>
          <button className="btn btn-primary" style={{background: 'linear-gradient(135deg, var(--accent), var(--accent-light))'}}>Call Emergency Now</button>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <h2 className="section-title">Ambulance Services</h2>
          <div className={styles.grid}>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🚑</div>
              <h3>Ground Ambulance</h3>
              <p className="text-muted">Rapid response ground transportation equipped with essential first-aid and life-support systems.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🏥</div>
              <h3>ICU Ambulance</h3>
              <p className="text-muted">Mobile Intensive Care Units fully equipped with ventilators, defibrillators, and specialized medical staff.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🚁</div>
              <h3>Air Ambulance</h3>
              <p className="text-muted">Emergency air transfer coordination for critically ill patients requiring immediate long-distance transport.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🚨</div>
              <h3>Inter-Hospital Transfer</h3>
              <p className="text-muted">Safe and secure patient transfers between medical facilities with continuous monitoring.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <h2 className={styles.ctaTitle}>24/7 Emergency Response</h2>
          <p className={styles.ctaDesc}>Our dispatch team is always on standby to route the nearest ambulance to your location.</p>
          <button className={`btn ${styles.ctaBtn}`}>Save Emergency Contact</button>
        </div>
      </section>
    </>
  );
}
