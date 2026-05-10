import Link from 'next/link';
import styles from './Services.module.css';
import {
  IconVideo, IconSearch, IconHome, IconAmbulance,
  IconPlane, IconPrescription, IconArrowRight,
} from './Icons';

const services = [
  {
    Icon: IconVideo,
    color: 'blue',
    title: 'Online Doctor Consultation',
    desc: 'Book instant video appointments with 200+ specialists. Receive digital prescriptions and follow-up care from home.',
    href: '/services/online-consultation',
  },
  {
    Icon: IconSearch,
    color: 'teal',
    title: 'Smart Doctor Catalog',
    desc: 'Search verified doctors by specialty, experience, language, and patient ratings. Filter by availability in seconds.',
    href: '/doctors',
  },
  {
    Icon: IconHome,
    color: 'green',
    title: 'Home Healthcare',
    desc: 'Schedule doctor home visits, nursing care, lab tests, and ECGs — all delivered to your doorstep.',
    href: '/services/home-healthcare',
  },
  {
    Icon: IconAmbulance,
    color: 'red',
    title: 'Emergency Ambulance',
    desc: 'Ground, ICU & air ambulance coordination available 24/7 for rapid life-saving response across Bangladesh.',
    href: '/services/ambulance',
  },
  {
    Icon: IconPlane,
    color: 'purple',
    title: 'International Treatment',
    desc: 'End-to-end support for treatment abroad — hospital selection, medical visa guidance & travel coordination.',
    href: '/services/international-support',
  },
  {
    Icon: IconPrescription,
    color: 'amber',
    title: 'Digital Prescriptions',
    desc: 'Secure, cloud-based medical vault. Access and share prescriptions, reports, and health records anytime.',
    href: '/services/digital-prescriptions',
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className="section-label">What We Offer</p>
            <h2 className="section-heading">Complete Healthcare<br />Under One Platform</h2>
          </div>
          <Link href="/#services" className={styles.viewAll}>
            View all services
            <IconArrowRight size={16} />
          </Link>
        </div>

        <div className={styles.grid}>
          {services.map(({ Icon, color, title, desc, href }, i) => (
            <Link
              key={i}
              href={href}
              className={`${styles.card} reveal reveal-delay-${(i % 4) + 1}`}
            >
              <div className={`${styles.cardIconWrap} ${styles[color]}`}>
                <Icon size={24} strokeWidth={1.75} />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTitle}>{title}</div>
                <div className={styles.cardDesc}>{desc}</div>
              </div>
              <div className={styles.cardLink}>
                Learn more
                <IconArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
