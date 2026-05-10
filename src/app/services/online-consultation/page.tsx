import Link from 'next/link';
import type { Metadata } from 'next';
import styles from '../ServicePage.module.css';

export const metadata: Metadata = {
  title: 'Online Doctor Consultation | Maxcure Healthcare',
  description: 'Book instant video consultations with 200+ specialist doctors. Get digital prescriptions and follow-up care from the comfort of your home.',
};

const steps = [
  { icon: '🔍', title: 'Find a Specialist', desc: 'Browse 200+ verified doctors by specialty, ratings, experience, and language.' },
  { icon: '📅', title: 'Book Instantly', desc: 'Choose a convenient time slot and confirm your appointment in seconds.' },
  { icon: '💻', title: 'Video Consultation', desc: 'Join a secure HD video call and discuss your health with the doctor in real-time.' },
  { icon: '📄', title: 'Get E-Prescription', desc: 'Receive a verified digital prescription, lab orders, or referral right after the call.' },
];

const features = [
  { icon: '🔐', bg: 'var(--blue-50)', title: 'End-to-End Encrypted', desc: 'All consultations are 100% private. Your health data and video calls are fully encrypted.' },
  { icon: '⏱️', bg: '#f0fdfa', title: 'Same-Day Appointments', desc: 'Book and consult within hours. No waiting rooms, no travel, no hassle.' },
  { icon: '📱', bg: 'var(--green-50)', title: 'Works on Any Device', desc: 'Join from your phone, tablet, or desktop. All you need is an internet connection.' },
  { icon: '💊', bg: '#fff7ed', title: 'Digital Prescriptions', desc: 'Fully valid prescriptions sent directly to you and the pharmacy of your choice.' },
  { icon: '🔄', title: 'Free Follow-Ups', bg: '#faf5ff', desc: 'Book a free 15-minute follow-up within 7 days if your symptoms persist.' },
  { icon: '🌐', bg: '#fef2f2', title: 'Multiple Languages', desc: 'Consult in Bengali, English, Hindi, or Arabic — choose your preferred language.' },
];

const faqs = [
  { q: 'How do I join my video consultation?', a: 'After booking, you will receive a secure link via SMS and email. Click the link at your appointment time to join the video call directly from your browser — no app download needed.' },
  { q: 'Is my consultation private and secure?', a: 'Yes. All video sessions are end-to-end encrypted. Your personal health information is stored securely and never shared without your consent.' },
  { q: 'What if I need an in-person visit?', a: 'If the doctor determines an in-person visit is necessary, they will provide a referral with all your consultation notes ready for the clinic.' },
  { q: 'Can I get a prescription through video consultation?', a: 'Yes. Doctors can issue fully valid digital prescriptions after a consultation which you can use at any pharmacy in Bangladesh.' },
  { q: 'What specialties are available?', a: 'We have 200+ doctors across 13+ specialties including Cardiology, Neurology, Gynecology, Pediatrics, Dermatology, Gastroenterology, and more.' },
];

export default function OnlineConsultationPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link> › <Link href="/#services">Services</Link> › Online Consultation
          </div>
          <div className={styles.heroInner}>
            <div className={styles.heroIcon} style={{ background: 'var(--blue-50)' }}>📹</div>
            <h1 className={styles.heroTitle}>Online Doctor<br /><span className="text-gradient">Consultation</span></h1>
            <p className={styles.heroDesc}>
              Connect with 200+ verified specialist doctors from home through secure HD video. Get real-time medical advice, e-prescriptions, and follow-up care — all in minutes.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/doctors" className="btn btn-primary btn-lg">Browse Doctors</Link>
              <a href="tel:01966453678" className="btn btn-ghost btn-lg">📞 Call Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={styles.section}>
        <div className="container">
          <p className="section-label">How It Works</p>
          <h2 className="section-heading">4 Simple Steps to Your Consultation</h2>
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

      {/* Features */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container">
          <p className="section-label">Why Choose Us</p>
          <h2 className="section-heading">Built for Patient Comfort</h2>
          <div className={styles.features}>
            {features.map((f, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureIcon} style={{ background: f.bg }}>{f.icon}</div>
                <div className={styles.featureTitle}>{f.title}</div>
                <div className={styles.featureDesc}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section}>
        <div className="container" style={{ maxWidth: 720 }}>
          <p className="section-label">FAQ</p>
          <h2 className="section-heading">Common Questions</h2>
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

      {/* CTA */}
      <div className="container">
        <div className={styles.ctaBanner}>
          <h2 className={styles.ctaTitle}>Ready to talk to a doctor?</h2>
          <p className={styles.ctaDesc}>Book your first consultation today. 200+ specialists available within the hour.</p>
          <div className={styles.ctaBtns}>
            <Link href="/doctors" className="btn btn-primary btn-lg">Find a Doctor →</Link>
            <a href="tel:01966453678" className="btn btn-secondary btn-lg">📞 01966-453678</a>
          </div>
        </div>
      </div>
    </main>
  );
}
