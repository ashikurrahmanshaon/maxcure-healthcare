import Link from 'next/link';
import type { Metadata } from 'next';
import styles from '../ServicePage.module.css';

export const metadata: Metadata = {
  title: 'Emergency Ambulance Service | Maxcure Healthcare',
  description: '24/7 emergency ambulance services in Bangladesh. Ground ambulance, ICU ambulance, air ambulance and critical hospital transfers available now.',
};

const types = [
  { icon: '🚑', bg: '#fef2f2', title: 'Ground Ambulance', desc: 'Basic and advanced life support ground ambulances available 24/7 for emergency response across Dhaka and Bangladesh.' },
  { icon: '🏥', bg: '#eff6ff', title: 'ICU Ambulance', desc: 'Fully equipped mobile ICU with ventilator, cardiac monitor, defibrillator, and critical care nurse on board.' },
  { icon: '🚁', bg: '#f0fdf4', title: 'Air Ambulance', desc: 'Helicopter and fixed-wing air ambulances for inter-city and international medical evacuations.' },
  { icon: '🔄', bg: '#faf5ff', title: 'Hospital Transfer', desc: 'Safe and medically supervised transfer between hospitals — including NICU and ICU patient transfers.' },
  { icon: '🧑‍⚕️', bg: '#fff7ed', title: 'Paramedic Support', desc: 'Certified paramedics and emergency physicians available with every ambulance dispatch.' },
  { icon: '🗺️', bg: '#f0fdfa', title: 'Nationwide Coverage', desc: 'We coordinate ambulance services across all 64 districts of Bangladesh through our network of partners.' },
];

const faqs = [
  { q: 'How quickly can an ambulance reach me?', a: 'In Dhaka city, our average dispatch time is under 8 minutes. In other major cities we aim for under 20 minutes depending on traffic and location.' },
  { q: 'What should I do in a medical emergency?', a: 'Call our emergency line immediately: 01966-453678. Stay calm, keep the patient comfortable, and do not move a patient with suspected spinal injury.' },
  { q: 'Do you provide ambulances for long-distance transfers?', a: 'Yes. We coordinate inter-district and international medical transfers including air ambulance. Please call us to discuss your specific requirements.' },
  { q: 'Are your ambulances equipped with medical equipment?', a: 'All our ambulances carry basic and advanced life support equipment. ICU ambulances include ventilators, cardiac monitors, syringe pumps, and defibrillators.' },
  { q: 'What is the cost of an ambulance?', a: 'Costs vary by distance, ambulance type, and equipment required. We provide transparent pricing — please call for an immediate quote before dispatch.' },
];

export default function AmbulancePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} style={{ background: 'none' }}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link> › <Link href="/#services">Services</Link> › Emergency Ambulance
          </div>
          <div className={styles.heroInner}>
            <div className={styles.heroIcon} style={{ background: '#fef2f2' }}>🚑</div>
            <h1 className={styles.heroTitle}>Emergency<br /><span style={{ color: '#dc2626' }}>Ambulance Service</span></h1>
            <p className={styles.heroDesc}>
              24/7 rapid-response ambulance coordination across Bangladesh. Ground, ICU, and air ambulances dispatched within minutes to save lives.
            </p>
            <div className={styles.heroCtas}>
              <a href="tel:01966453678" className="btn btn-danger btn-lg">🚨 Call Emergency Now</a>
              <a href="tel:01612369593" className="btn btn-ghost btn-lg">📞 01612-369593</a>
            </div>
          </div>
        </div>
      </section>

      {/* Ambulance Types */}
      <section className={styles.section}>
        <div className="container">
          <p className="section-label">Our Fleet</p>
          <h2 className="section-heading">Ambulance Services Available</h2>
          <div className={styles.features}>
            {types.map((t, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureIcon} style={{ background: t.bg }}>{t.icon}</div>
                <div className={styles.featureTitle}>{t.title}</div>
                <div className={styles.featureDesc}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container" style={{ maxWidth: 720 }}>
          <p className="section-label">Information</p>
          <h2 className="section-heading">Important FAQs</h2>
          <div className={styles.faqList}>
            {faqs.map((f, i) => (
              <div key={i} className={styles.faqItem}>
                <div className={styles.faqQ}>{f.q}</div>
                <div className={styles.faqA}>{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className={styles.ctaBanner}>
          <h2 className={styles.ctaTitle}>🚨 Medical Emergency?</h2>
          <p className={styles.ctaDesc}>Do not wait. Call our emergency line immediately. We dispatch within minutes, 24 hours a day, 7 days a week.</p>
          <div className={styles.ctaBtns}>
            <a href="tel:01966453678" className="btn btn-danger btn-lg" style={{fontSize:'1.125rem',padding:'16px 36px'}}>📞 01966-453678</a>
            <a href="tel:01612369593" className="btn btn-secondary btn-lg">📞 01612-369593</a>
          </div>
        </div>
      </div>
    </main>
  );
}
