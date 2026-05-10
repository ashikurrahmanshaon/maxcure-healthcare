import styles from '../ServicePage.module.css';

export default function DigitalPrescriptions() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent} animate-fade-in`}>
          <div className={styles.icon} style={{fontSize: '4rem', background: 'transparent'}}>📄</div>
          <h1 className={styles.title}>Digital <span className="text-gradient">Prescriptions</span></h1>
          <p className={styles.desc}>
            Never lose a prescription again. Manage all your medical records, test reports, and doctor prescriptions securely in one digital vault.
          </p>
          <button className="btn btn-primary">View My Records</button>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <h2 className="section-title">Digital Vault Features</h2>
          <div className={styles.grid}>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>📱</div>
              <h3>Instant Access</h3>
              <p className="text-muted">Access your prescriptions instantly from your mobile or desktop right after your consultation.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🔒</div>
              <h3>Bank-Grade Security</h3>
              <p className="text-muted">Your medical records are encrypted and stored with the highest standards of data protection.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>📤</div>
              <h3>Easy Sharing</h3>
              <p className="text-muted">Securely share your medical history and test reports with other specialists or pharmacies.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🔔</div>
              <h3>Refill Reminders</h3>
              <p className="text-muted">Get automated notifications when it's time to refill your ongoing medications or book a follow-up.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Secure your medical history</h2>
          <p className={styles.ctaDesc}>Sign up today to start organizing your health records digitally.</p>
          <button className={`btn ${styles.ctaBtn}`}>Create Patient Account</button>
        </div>
      </section>
    </>
  );
}
