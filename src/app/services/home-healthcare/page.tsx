import styles from '../ServicePage.module.css';

export default function HomeHealthcare() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent} animate-fade-in`}>
          <div className={styles.icon} style={{fontSize: '4rem', background: 'transparent'}}>🏠</div>
          <h1 className={styles.title}>Home <span className="text-gradient">Healthcare Services</span></h1>
          <p className={styles.desc}>
            Professional medical care delivered straight to your doorstep. From doctor visits to nursing support and elderly care.
          </p>
          <button className="btn btn-primary">Request Home Visit</button>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <h2 className="section-title">Care at Home</h2>
          <div className={styles.grid}>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>👨‍⚕️</div>
              <h3>Doctor Home Visits</h3>
              <p className="text-muted">Get fully qualified medical doctors to visit your home for personalized diagnoses and treatments.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>👩‍⚕️</div>
              <h3>Nursing Support</h3>
              <p className="text-muted">Trained and certified nurses available for post-operative care, dressing, and daily medical assistance.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🧓</div>
              <h3>Elderly Patient Care</h3>
              <p className="text-muted">Specialized long-term or short-term care plans for elderly family members needing dedicated attention.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🔬</div>
              <h3>Home Diagnostics</h3>
              <p className="text-muted">Blood collection, ECGs, and other necessary diagnostic sample collections done safely at home.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Need specialized care at home?</h2>
          <p className={styles.ctaDesc}>Contact our support team to customize a home healthcare plan that fits your exact needs.</p>
          <button className={`btn ${styles.ctaBtn}`}>Contact Support</button>
        </div>
      </section>
    </>
  );
}
