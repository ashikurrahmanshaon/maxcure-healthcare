import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className="container">
        <div className={styles.grid}>

          {/* Brand Column */}
          <div className={styles.brand}>
            <div className={styles.logoRow}>
              <div className={styles.logoIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3v4M12 17v4M3 12h4M17 12h4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="12" cy="12" r="3" fill="white"/>
                </svg>
              </div>
              <span className={styles.logoText}>Maxcure <span>Healthcare</span></span>
            </div>
            <p className={styles.tagline}>
              Bangladesh&apos;s trusted digital healthcare platform — connecting patients with expert doctors, emergency services, and international medical support.
            </p>
            <div className={styles.socialLinks}>
              <a href="https://www.facebook.com/oo7si" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="Facebook">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Services</h4>
            <ul className={styles.linkList}>
              <li><Link href="/services/online-consultation">Online Consultation</Link></li>
              <li><Link href="/services/doctor-catalog">Find a Doctor</Link></li>
              <li><Link href="/services/home-healthcare">Home Healthcare</Link></li>
              <li><Link href="/services/ambulance">Emergency Ambulance</Link></li>
              <li><Link href="/services/international-support">International Support</Link></li>
              <li><Link href="/services/digital-prescriptions">Digital Prescriptions</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Company</h4>
            <ul className={styles.linkList}>
              <li><Link href="/#about">About Us</Link></li>
              <li><Link href="/#doctors">Our Doctors</Link></li>
              <li><Link href="/#ambulance">Emergency</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.contactIcon}>📍</span>
                <span>House #369, Road #06, 3rd Floor, West Baridhara DOHS, Dhaka, Bangladesh</span>
              </li>
              <li>
                <span className={styles.contactIcon}>📞</span>
                <span>01966-453678 &nbsp;|&nbsp; 01612-369593</span>
              </li>
              <li>
                <span className={styles.contactIcon}>✉️</span>
                <a href="mailto:maxcurehealthcareltd@gmail.com">maxcurehealthcareltd@gmail.com</a>
              </li>
            </ul>
            <a href="tel:01966453678" className={`btn btn-danger btn-sm ${styles.callBtn}`}>
              🚑 Call Emergency
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Maxcure Healthcare LTD. Founded by Dr. Siyam Bhuiyan. All Rights Reserved.</p>
          <p className={styles.bottomRight}>
            <Link href="/">Privacy Policy</Link>
            <Link href="/">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
