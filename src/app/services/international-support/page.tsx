import Link from 'next/link';
import type { Metadata } from 'next';
import styles from '../ServicePage.module.css';

export const metadata: Metadata = {
  title: 'International Medical Treatment Support | Maxcure Healthcare',
  description: 'End-to-end international treatment coordination from Bangladesh to India, Thailand, Singapore, Turkey and more. Medical visa, hospital appointments, and travel support.',
};

const destinations = [
  { flag: '🇮🇳', country: 'India', hospitals: 'Apollo, Fortis, AIIMS, Manipal', specialties: 'Cancer, Cardiac, Neuro, Orthopedics' },
  { flag: '🇹🇭', country: 'Thailand', hospitals: 'Bumrungrad, Bangkok Hospital', specialties: 'Surgery, Fertility, Dermatology' },
  { flag: '🇸🇬', country: 'Singapore', hospitals: 'Mount Elizabeth, Gleneagles, NUH', specialties: 'Oncology, Neurology, Cardiac' },
  { flag: '🇹🇷', country: 'Turkey', hospitals: 'Acibadem, Memorial, Medicana', specialties: 'Hair Transplant, Dental, Orthopedics' },
  { flag: '🇲🇾', country: 'Malaysia', hospitals: 'Pantai, KPJ, Sunway Medical', specialties: 'General Surgery, Cardiology' },
  { flag: '🇩🇪', country: 'Germany', hospitals: 'Charité, Heidelberg University', specialties: 'Advanced Cancer, Rare Diseases' },
];

const services = [
  { icon: '🏥', title: 'Hospital Selection', desc: 'We identify the best hospital and specialist for your condition based on your medical reports and budget.' },
  { icon: '📋', title: 'Medical Opinion', desc: 'Obtain a second opinion from internationally renowned specialists before committing to treatment abroad.' },
  { icon: '✈️', title: 'Travel Coordination', desc: 'Flight booking, airport pickup, and hotel accommodation near the hospital all arranged for you.' },
  { icon: '📄', title: 'Visa Assistance', desc: 'We prepare and guide you through the medical visa application process for any destination country.' },
  { icon: '💬', title: 'Language Support', desc: 'Bilingual coordinators accompany you or support you remotely throughout your treatment journey.' },
  { icon: '🔄', title: 'Follow-Up Care', desc: 'Post-treatment follow-up managed back in Bangladesh through our network of partner specialists.' },
];

const faqs = [
  { q: 'Which countries do you facilitate treatment in?', a: 'We primarily coordinate treatment in India, Thailand, Singapore, Turkey, Malaysia, and Germany. We can also help with other destinations based on your specific medical needs.' },
  { q: 'How do I start the process?', a: 'Call us or book a consultation online. Share your medical reports and we will get you a hospital recommendation and cost estimate within 48 hours.' },
  { q: 'Do you help with medical visa applications?', a: 'Yes. Our visa team prepares all required documentation including invitation letters from hospitals, medical summaries, and assists with the embassy appointment.' },
  { q: 'What does your service cost?', a: 'Our coordination service is partially or fully covered by partner hospitals. Call us for a transparent breakdown of all costs before you commit to anything.' },
];

export default function InternationalSupportPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link> › <Link href="/#services">Services</Link> › International Support
          </div>
          <div className={styles.heroInner}>
            <div className={styles.heroIcon} style={{ background: '#faf5ff' }}>✈️</div>
            <h1 className={styles.heroTitle}>International<br /><span className="text-gradient">Medical Support</span></h1>
            <p className={styles.heroDesc}>
              Complete end-to-end support for treatment abroad. Hospital selection, medical visa, travel, and interpreter — we handle everything so you can focus on healing.
            </p>
            <div className={styles.heroCtas}>
              <a href="tel:01966453678" className="btn btn-primary btn-lg">📞 Start Your Journey</a>
              <Link href="/doctors" className="btn btn-ghost btn-lg">Talk to a Doctor First</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className={styles.section}>
        <div className="container">
          <p className="section-label">Destinations</p>
          <h2 className="section-heading">Top Treatment Destinations</h2>
          <div className={styles.infoGrid} style={{ gridTemplateColumns: 'repeat(3,1fr)', marginTop: 40 }}>
            {destinations.map((d, i) => (
              <div key={i} className={styles.infoItem}>
                <div className={styles.infoItemIcon} style={{ fontSize: '2rem' }}>{d.flag}</div>
                <div>
                  <div className={styles.infoItemTitle}>{d.country}</div>
                  <div className={styles.infoItemDesc}><strong>Hospitals:</strong> {d.hospitals}</div>
                  <div className={styles.infoItemDesc}><strong>Specialties:</strong> {d.specialties}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container">
          <p className="section-label">Our Support</p>
          <h2 className="section-heading">Everything We Handle For You</h2>
          <div className={styles.features}>
            {services.map((s, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureIcon} style={{ background: '#faf5ff' }}>{s.icon}</div>
                <div className={styles.featureTitle}>{s.title}</div>
                <div className={styles.featureDesc}>{s.desc}</div>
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
          <h2 className={styles.ctaTitle}>Ready to Explore International Treatment?</h2>
          <p className={styles.ctaDesc}>Share your medical reports and we will find the right hospital for you within 48 hours.</p>
          <div className={styles.ctaBtns}>
            <a href="tel:01966453678" className="btn btn-primary btn-lg">📞 Call: 01966-453678</a>
            <Link href="/doctors" className="btn btn-secondary btn-lg">Get Doctor Opinion</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
