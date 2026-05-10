'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Services',      href: '/#services' },
  { label: 'Doctors',       href: '/doctors' },
  { label: 'Ambulance',     href: '/#ambulance' },
  { label: 'International', href: '/#international' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close menu on route change / outside click
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.navContainer}`}>

          {/* Logo */}
          <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
            <div className={styles.logoIcon}>
              <Image src="/logo.png" alt="Maxcure Logo" width={24} height={24} className={styles.logoImg} />
            </div>
            <span className={styles.logoText}>Maxcure <span>Healthcare</span></span>
          </Link>

          {/* Desktop Links */}
          <nav className={styles.navLinks}>
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} className={styles.navLink}>{l.label}</Link>
            ))}
          </nav>

          {/* Actions */}
          <div className={styles.navActions}>
            <Link href="/#contact" className={styles.emergencyBtn}>
              <span className={styles.emergencyDot}></span>
              <span>Emergency</span>
            </Link>
            <Link href="/doctors" className={`btn btn-primary btn-sm ${styles.btnConsult}`}>
              Book Now
            </Link>
            {/* Hamburger */}
            <button
              className={styles.hamburger}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span className={`${styles.bar} ${menuOpen ? styles.barX1 : ''}`}></span>
              <span className={`${styles.bar} ${menuOpen ? styles.barHide : ''}`}></span>
              <span className={`${styles.bar} ${menuOpen ? styles.barX2 : ''}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerHeader}>
          <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
            <div className={styles.logoIcon}>
              <Image src="/logo.png" alt="Maxcure Logo" width={22} height={22} className={styles.logoImg} />
            </div>
            <span className={styles.logoText}>Maxcure <span>Healthcare</span></span>
          </Link>
          <button className={styles.closeBtn} onClick={() => setMenuOpen(false)} aria-label="Close menu">✕</button>
        </div>
        <nav className={styles.drawerNav}>
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} className={styles.drawerLink} onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className={styles.drawerActions}>
          <Link href="/doctors" className="btn btn-primary" style={{width:'100%', justifyContent:'center'}} onClick={() => setMenuOpen(false)}>
            📹 Book Consultation
          </Link>
          <a href="tel:01966453678" className="btn btn-danger" style={{width:'100%', justifyContent:'center'}} onClick={() => setMenuOpen(false)}>
            🚑 Emergency: 01966-453678
          </a>
        </div>
      </div>
      <div
        className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Mobile Bottom Navigation */}
      <nav className={styles.mobileBottomNav}>
        <Link href="/" className={styles.mobileNavItem}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span>Home</span>
        </Link>
        <Link href="/doctors" className={styles.mobileNavItem}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <span>Doctors</span>
        </Link>
        <Link href="/#services" className={styles.mobileNavCenterItem}>
          <div className={styles.mobileNavCenterIcon}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
          </div>
        </Link>
        <Link href="/#ambulance" className={styles.mobileNavItem}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
            <path d="M15 18H9"/>
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
            <circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>
          </svg>
          <span>Ambulance</span>
        </Link>
        <Link href="/#contact" className={styles.mobileNavItem}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.5 2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
          </svg>
          <span>Contact</span>
        </Link>
      </nav>
    </>
  );
}
