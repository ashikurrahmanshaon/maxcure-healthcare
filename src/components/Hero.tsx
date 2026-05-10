import Link from 'next/link';
import Image from 'next/image';
import styles from './Hero.module.css';
import { IconAmbulance, IconCheckCircle, IconStethoscope, IconArrowRight } from './Icons';

const stats = [
  { num: '50,000+', label: 'Patients Served' },
  { num: '200+',    label: 'Specialist Doctors' },
  { num: '24/7',    label: 'Emergency Support' },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.heroGrid}>

          {/* ── Left Content ── */}
          <div className={`${styles.heroContent} animate-fade-up`}>
            <div className={styles.tag}>
              <span className={styles.tagDot}></span>
              Bangladesh&apos;s #1 Digital Healthcare
            </div>

            <h1 className={styles.heroTitle}>
              Expert Medical Care<br />
              <span className="text-gradient">At Your Fingertips</span>
            </h1>

            <p className={styles.heroSubtitle}>
              Connect with 200+ verified specialist doctors, book same-day home visits, or request emergency ambulance — all from one secure platform trusted by 50,000+ patients.
            </p>

            <div className={styles.heroCtas}>
              <Link href="/doctors" className="btn btn-primary btn-lg">
                Book a Consultation
                <IconArrowRight size={18} />
              </Link>
              <Link href="/services/ambulance" className={`btn btn-ghost btn-lg ${styles.emergencyCta}`}>
                <IconAmbulance size={18} />
                Emergency Now
              </Link>
            </div>

            {/* Trust signals */}
            <div className={styles.trustRow}>
              <div className={styles.trustAvatars}>
                {['SH','MA','RK','NK'].map((i) => (
                  <div key={i} className={styles.avatar}>{i}</div>
                ))}
              </div>
              <div className={styles.trustText}>
                <strong>50,000+ Happy Patients</strong>
                Across Bangladesh &amp; abroad
              </div>
              <div className={styles.dividerV}></div>
              <div className={styles.ratingRow}>
                <span className={styles.stars}>★★★★★</span>
                <span>4.9 / 5 rating</span>
              </div>
            </div>
          </div>

          {/* ── Right Visual ── */}
          <div className={`${styles.heroVisual} animate-fade-up delay-200`}>
            {/* Floating card top-left */}
            <div className={`${styles.floatCard} ${styles.cardTopLeft}`}>
              <div className={`${styles.floatCardIcon} ${styles.iconGreen}`}>
                <IconCheckCircle size={20} color="var(--green-600)" strokeWidth={2} />
              </div>
              <div>
                <div className={styles.floatCardNum}>98%</div>
                <div className={styles.floatCardLabel}>Patient Satisfaction</div>
              </div>
            </div>

            <div className={styles.imageWrapper}>
              <Image
                src="/hero.png"
                alt="Maxcure Healthcare — trusted doctors"
                fill
                className={styles.heroImg}
                priority
              />
            </div>

            {/* Floating card bottom-right */}
            <div className={`${styles.floatCard} ${styles.cardBotRight}`}>
              <div className={`${styles.floatCardIcon} ${styles.iconBlue}`}>
                <IconStethoscope size={20} color="var(--blue-600)" strokeWidth={2} />
              </div>
              <div>
                <div className={styles.floatCardNum}>200+</div>
                <div className={styles.floatCardLabel}>Verified Specialists</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className={`${styles.statsStrip} animate-fade-up delay-400`}>
          {stats.map(s => (
            <div key={s.num} className={styles.statItem}>
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
