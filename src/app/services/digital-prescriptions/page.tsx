import Link from 'next/link';
import type { Metadata } from 'next';
import styles from '../ServicePage.module.css';

export const metadata: Metadata = {
  title: 'Digital Prescriptions & Health Records | Maxcure Healthcare',
  description: 'Access, manage and share your digital prescriptions, medical reports, and health records securely on the Maxcure Healthcare platform.',
};

const features = [
  { icon: '📄', bg: '#fff7ed', title: 'Digital Prescriptions', desc: 'All prescriptions issued via Maxcure are stored digitally. Access them anytime, share instantly with pharmacies.' },
  { icon: '🔐', bg: 'var(--blue-50)', title: 'Secure Medical Vault', desc: 'Military-grade encryption protects your health data. You control who can view your records.' },
  { icon: '📊', bg: '#f0fdf4', title: 'Health History Timeline', desc: 'View your complete consultation history, diagnoses, medications, and test results in one timeline.' },
  { icon: '📤', bg: 'var(--green-50)', title: 'Easy Sharing', desc: 'Share records with any doctor, hospital, or family member via a secure one-time link.' },
  { icon: '🔬', bg: '#faf5ff', title: 'Lab Report Storage', desc: 'Upload and store all your laboratory test results, X-rays, MRI reports, and imaging files.' },
  { icon: '📱', bg: '#f0fdfa', title: 'Access Anywhere', desc: 'Access your full medical history from any device — phone, tablet, or desktop — 24/7.' },
];

const steps = [
  { icon: '👨‍⚕️', title: 'Consult a Doctor', desc: 'Book a consultation through Maxcure. The doctor reviews your case and creates the digital prescription.' },
  { icon: '✅', title: 'Prescription Issued', desc: 'A verified digital prescription is generated with the doctor\'s BMDC registration, signature, and QR code.' },
  { icon: '📥', title: 'Stored in Your Vault', desc: 'The prescription is automatically saved to your personal health vault, along with consultation notes.' },
  { icon: '🏪', title: 'Use at Any Pharmacy', desc: 'Share your digital prescription with any pharmacy in Bangladesh — they can verify it via QR code scan.' },
];

const faqs = [
  { q: 'Are digital prescriptions valid in Bangladesh?', a: 'Yes. Digital prescriptions issued by BMDC-registered doctors through Maxcure Healthcare are fully valid across Bangladesh. Each prescription has a verified QR code.' },
  { q: 'How do I access my past prescriptions?', a: 'Log in to your Maxcure account and go to "My Health Records". All your prescriptions and consultation reports are stored there chronologically.' },
  { q: 'Can I upload my own lab reports?', a: 'Yes. You can upload PDFs, images, and documents directly to your health vault. Supported formats include PDF, JPG, PNG, and DICOM for medical imaging.' },
  { q: 'Who can see my medical records?', a: 'Only you and the doctors you explicitly authorize can view your records. Maxcure Healthcare never shares your health data with third parties.' },
];

export default function DigitalPrescriptionsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link> › <Link href="/#services">Services</Link> › Digital Prescriptions
          </div>
          <div className={styles.heroInner}>
            <div className={styles.heroIcon} style={{ background: '#fff7ed' }}>📋</div>
            <h1 className={styles.heroTitle}>Digital Prescriptions<br /><span className="text-gradient">& Health Records</span></h1>
            <p className={styles.heroDesc}>
              Your complete medical history, prescriptions, and lab reports — stored securely in one place and accessible from anywhere, anytime.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/doctors" className="btn btn-primary btn-lg">Get a Prescription</Link>
              <a href="tel:01966453678" className="btn btn-ghost btn-lg">📞 Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={styles.section}>
        <div className="container">
          <p className="section-label">How It Works</p>
          <h2 className="section-heading">From Consultation to Pharmacy in 4 Steps</h2>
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
          <p className="section-label">Features</p>
          <h2 className="section-heading">Your Personal Health Vault</h2>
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

      <div className="container">
        <div className={styles.ctaBanner}>
          <h2 className={styles.ctaTitle}>Manage Your Health Records Today</h2>
          <p className={styles.ctaDesc}>Book a consultation to receive your first verified digital prescription and unlock your health vault.</p>
          <div className={styles.ctaBtns}>
            <Link href="/doctors" className="btn btn-primary btn-lg">Find a Doctor →</Link>
            <a href="tel:01966453678" className="btn btn-secondary btn-lg">📞 01966-453678</a>
          </div>
        </div>
      </div>
    </main>
  );
}
