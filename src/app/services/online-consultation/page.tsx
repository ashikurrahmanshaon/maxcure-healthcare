import styles from '../ServicePage.module.css';

export default function OnlineConsultation() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent} animate-fade-in`}>
          <div className={styles.icon} style={{fontSize: '4rem', background: 'transparent'}}>👨‍⚕️</div>
          <h1 className={styles.title}>Online <span className="text-gradient">Doctor Consultation</span></h1>
          <p className={styles.desc}>
            Connect with top specialist doctors from the comfort of your home. High-quality video conferencing, digital prescriptions, and secure follow-ups.
          </p>
          <button className="btn btn-primary">Book Consultation Now</button>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className={styles.grid}>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>🔍</div>
              <h3>1. Find a Specialist</h3>
              <p className="text-muted">Search through our catalog of verified specialists based on your symptoms and needs.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>📅</div>
              <h3>2. Book Appointment</h3>
              <p className="text-muted">Choose a convenient time slot and book your session instantly.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>💻</div>
              <h3>3. Live Video Consult</h3>
              <p className="text-muted">Join the secure video call. Discuss your health issues with the doctor in real-time.</p>
            </div>
            <div className={`${styles.featureCard} glass`}>
              <div className={styles.icon}>📄</div>
              <h3>4. Get E-Prescription</h3>
              <p className="text-muted">Receive your digital prescription immediately after the consultation ends.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Ready to talk to a doctor?</h2>
          <p className={styles.ctaDesc}>Get medical advice, prescriptions, and follow-ups within minutes.</p>
          <button className={`btn ${styles.ctaBtn}`}>Find a Doctor</button>
        </div>
      </section>
    </>
  );
}
