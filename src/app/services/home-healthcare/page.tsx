import Link from 'next/link';
import type { Metadata } from 'next';
import styles from '../ServicePage.module.css';

export const metadata: Metadata = {
  title: 'Home Healthcare Services | Maxcure Healthcare',
  description: 'Professional doctor home visits, nursing care, lab tests, ECG, and physiotherapy delivered to your doorstep across Dhaka and Bangladesh.',
};

const services = [
  { icon: '🩺', title: 'Doctor Home Visit', desc: 'A qualified doctor visits your home to diagnose, treat, and prescribe on the spot.' },
  { icon: '💉', title: 'Nursing Care', desc: 'Trained nurses for wound dressing, IV drips, catheter care, and post-operative care.' },
  { icon: '🔬', title: 'Home Lab Tests', desc: 'Blood tests, urine analysis, CBC, lipid profile, diabetes tests collected at your home.' },
  { icon: '❤️', title: 'ECG at Home', desc: 'Electrocardiogram (ECG) performed by trained technicians at your doorstep.' },
  { icon: '🧘', title: 'Physiotherapy', desc: 'Certified physiotherapists visit for stroke rehabilitation, joint pain, and back problems.' },
  { icon: '👴', title: 'Elderly Care', desc: 'Dedicated care plans for senior patients including monitoring and long-term support.' },
];

const steps = [
  { icon: '📱', title: 'Book Service', desc: 'Select the service you need and book a time slot from our app or by phone.' },
  { icon: '✅', title: 'Confirmation', desc: 'We confirm your booking within 15 minutes and assign a qualified healthcare professional.' },
  { icon: '🚗', title: 'We Come to You', desc: 'The doctor or nurse arrives at your home at your scheduled time with all equipment.' },
  { icon: '📋', title: 'Report & Follow-up', desc: 'Receive detailed reports, prescriptions, and a follow-up schedule digitally.' },
];

const faqs = [
  { q: 'What areas do you cover?', a: 'We currently cover all major areas of Dhaka including Mirpur, Gulshan, Dhanmondi, Uttara, Bashundhara, Motijheel, and surrounding suburbs. We are expanding to Chittagong and Sylhet soon.' },
  { q: 'How quickly can a doctor arrive?', a: 'For standard appointments, we can arrange a visit within 3–6 hours. For urgent cases, we offer express visits within 1–2 hours subject to availability.' },
  { q: 'What payment methods are accepted?', a: 'We accept bKash, Nagad, Rocket, all major bank cards, and cash at the time of service.' },
  { q: 'Are the doctors verified?', a: 'All our home-visiting doctors are MBBS-qualified, registered with BMDC (Bangladesh Medical & Dental Council), and background-checked by Maxcure Healthcare.' },
];

export default function HomeHealthcarePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link> › <Link href="/#services">Services</Link> › Home Healthcare
          </div>
          <div className={styles.heroInner}>
            <div className={styles.heroIcon} style={{ background: 'var(--green-50)' }}>🏠</div>
            <h1 className={styles.heroTitle}>Home<br /><span className="text-gradient">Healthcare Services</span></h1>
            <p className={styles.heroDesc}>
              Professional medical care delivered to your doorstep. Doctor visits, nursing, lab tests, ECG, and physiotherapy — no need to leave your home.
            </p>
            <div className={styles.heroCtas}>
              <a href="tel:01966453678" className="btn btn-primary btn-lg">📞 Book a Home Visit</a>
              <Link href="/doctors" className="btn btn-ghost btn-lg">View Doctors</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={styles.section}>
        <div className="container">
          <p className="section-label">What We Offer</p>
          <h2 className="section-heading">Complete Home Medical Services</h2>
          <div className={styles.features}>
            {services.map((s, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureIcon} style={{ background: 'var(--green-50)' }}>{s.icon}</div>
                <div className={styles.featureTitle}>{s.title}</div>
                <div className={styles.featureDesc}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container">
          <p className="section-label">Process</p>
          <h2 className="section-heading">How It Works</h2>
          <div className={styles.steps}>
            {steps.map((s, i) => (
              <div key={i} className={styles.step}>
                <div className={styles.stepNum}>{i + 1}</div>
                <div className={styles.stepIcon}>{s.icon}</div>
                <div className={styles.stepTitle}>{s.title}</div>
                <div className={styles.stepDesc}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section}>
        <div className="container" style={{ maxWidth: 720 }}>
          <p className="section-label">FAQ</p>
          <h2 className="section-heading">Frequently Asked Questions</h2>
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
          <h2 className={styles.ctaTitle}>Book a Home Visit Today</h2>
          <p className={styles.ctaDesc}>Available 7 days a week across Dhaka. Same-day appointments available.</p>
          <div className={styles.ctaBtns}>
            <a href="tel:01966453678" className="btn btn-primary btn-lg">📞 Call: 01966-453678</a>
            <a href="tel:01612369593" className="btn btn-secondary btn-lg">📞 01612-369593</a>
          </div>
        </div>
      </div>
    </main>
  );
}
