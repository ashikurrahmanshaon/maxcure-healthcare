import styles from '../ServicePage.module.css';

export default function InternationalSupport() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent} animate-fade-in`}>
          <div className={styles.icon} style={{fontSize: '4rem', background: 'transparent'}}>✈️</div>
          <h1 className={styles.title}>International <span className="text-gradient">Medical Support</span></h1>
          <p className={styles.desc}>
            Complete end-to-end patient management for those seeking advanced medical treatments abroad. We handle the logistics so you can focus on healing.
          </p>
          <button className="btn btn-primary">Start Your Journey</button>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <h2 className="section-title">Global Healthcare Network</h2>
          <div className={styles.grid}>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🏥</div>
              <h3>Hospital Coordination</h3>
              <p className="text-muted">Direct partnerships with top-tier international hospitals to arrange your admission and treatment plans.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🛂</div>
              <h3>Medical Visa Guidance</h3>
              <p className="text-muted">Comprehensive assistance with medical visa applications, documentation, and processing.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>📋</div>
              <h3>Treatment Planning</h3>
              <p className="text-muted">Pre-travel online consultations with international specialists to outline exact treatment protocols and costs.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🛫</div>
              <h3>Travel & Accommodation</h3>
              <p className="text-muted">Arranging safe air travel, airport pick-ups, and comfortable accommodation near the medical facility.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Need treatment abroad?</h2>
          <p className={styles.ctaDesc}>Get a free consultation regarding international healthcare options and estimated costs.</p>
          <button className={`btn ${styles.ctaBtn}`}>Request Information</button>
        </div>
      </section>
    </>
  );
}
