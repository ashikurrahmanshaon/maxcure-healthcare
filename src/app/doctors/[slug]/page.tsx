import { notFound } from 'next/navigation';
import Link from 'next/link';
import { doctors, specialties } from '@/data/doctors';
import styles from './bio.module.css';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = doctors.find(d => d.id === slug);
  if (!doc) return { title: 'Doctor Not Found | Maxcure Healthcare' };
  return {
    title: `${doc.name} — ${doc.specialty} | Maxcure Healthcare`,
    description: doc.bio.slice(0, 155),
  };
}

export default async function DoctorBioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = doctors.find(d => d.id === slug);
  if (!doc) notFound();

  const specMeta = specialties.find(s => s.slug === doc.specialtySlug);
  const relatedDocs = doctors.filter(d => d.specialtySlug === doc.specialtySlug && d.id !== doc.id).slice(0, 3);

  return (
    <main className={styles.page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className="container">
          <Link href="/">Home</Link>
          <span>›</span>
          <Link href="/doctors">Doctors</Link>
          <span>›</span>
          <span>{doc.name}</span>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>

          {/* ── Left: Main Content ── */}
          <div className={styles.main}>
            {/* Profile Header */}
            <div className={styles.profileCard}>
              <div className={styles.profileTop}>
                <div className={styles.avatar}>
                  {doc.name.split(' ').slice(1, 3).map(n => n[0]).join('')}
                </div>
                <div className={styles.profileInfo}>
                  <div className={styles.profileMeta}>
                    <span className={styles.specTag}>{specMeta?.icon} {doc.specialty}</span>
                    <span className={`${styles.availBadge} ${doc.available ? styles.availGreen : styles.availGray}`}>
                      <span className={styles.dot}></span>
                      {doc.available ? 'Available Today' : 'Not Available Today'}
                    </span>
                  </div>
                  <h1 className={styles.docName}>{doc.name}</h1>
                  <p className={styles.docTitle}>{doc.title}</p>
                  <p className={styles.hospital}>
                    🏥 {doc.hospital} — {doc.location}
                  </p>
                  <div className={styles.statsRow}>
                    <div className={styles.stat}>
                      <span className={styles.statNum}>⭐ {doc.rating}</span>
                      <span className={styles.statLabel}>({doc.reviews} reviews)</span>
                    </div>
                    <div className={styles.statDiv}></div>
                    <div className={styles.stat}>
                      <span className={styles.statNum}>{doc.experience} yrs</span>
                      <span className={styles.statLabel}>Experience</span>
                    </div>
                    <div className={styles.statDiv}></div>
                    <div className={styles.stat}>
                      <span className={styles.statNum}>৳{doc.fee}</span>
                      <span className={styles.statLabel}>Consult fee</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>About Dr. {doc.name.split(' ').slice(-1)[0]}</h2>
              <p className={styles.bio}>{doc.bio}</p>
            </div>

            {/* Education */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Education & Training</h2>
              <div className={styles.timeline}>
                {doc.education.map((e, i) => (
                  <div key={i} className={styles.timelineItem}>
                    <div className={styles.timelineDot}></div>
                    <div className={styles.timelineContent}>
                      <span className={styles.timelineYear}>{e.year}</span>
                      <h4 className={styles.timelineDegree}>{e.degree}</h4>
                      <p className={styles.timelineInstitution}>{e.institution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Conditions */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Conditions Treated</h2>
              <div className={styles.conditionsList}>
                {doc.conditions.map((c, i) => (
                  <span key={i} className={styles.conditionTag}>{c}</span>
                ))}
              </div>
            </div>

            {/* Awards */}
            {doc.awards.length > 0 && (
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Awards & Recognition</h2>
                <ul className={styles.awardsList}>
                  {doc.awards.map((a, i) => (
                    <li key={i} className={styles.awardItem}>
                      <span className={styles.awardIcon}>🏆</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Languages */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Languages Spoken</h2>
              <div className={styles.langList}>
                {doc.languages.map((l, i) => (
                  <span key={i} className={styles.langTag}>🌐 {l}</span>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Booking Sidebar ── */}
          <div className={styles.sidebar}>
            {/* Booking Card */}
            <div className={styles.bookCard}>
              <h3 className={styles.bookTitle}>Book Appointment</h3>
              <div className={styles.bookFee}>
                <span>Consultation Fee</span>
                <strong>৳{doc.fee}</strong>
              </div>
              <div className={styles.bookSlot}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>Next available: <strong>{doc.nextSlot}</strong></span>
              </div>
              <div className={styles.bookOptions}>
                <button className={`btn btn-primary ${styles.bookBtn}`}>
                  📹 Video Consultation
                </button>
                <button className={`btn btn-secondary ${styles.bookBtn}`}>
                  🏠 Home Visit
                </button>
                <a href={`tel:${doc.phone}`} className={`btn btn-ghost ${styles.bookBtn}`}>
                  📞 Call: {doc.phone}
                </a>
              </div>
            </div>

            {/* Quick Info */}
            <div className={styles.infoCard}>
              <h4 className={styles.infoTitle}>Quick Info</h4>
              <ul className={styles.infoList}>
                <li><span>Specialty</span><strong>{doc.specialty}</strong></li>
                <li><span>Experience</span><strong>{doc.experience} years</strong></li>
                <li><span>Hospital</span><strong>{doc.hospital}</strong></li>
                <li><span>Location</span><strong>{doc.location}</strong></li>
                <li><span>Languages</span><strong>{doc.languages.join(', ')}</strong></li>
                <li><span>Next Slot</span><strong className={styles.greenText}>{doc.nextSlot}</strong></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Doctors */}
        {relatedDocs.length > 0 && (
          <div className={styles.related}>
            <h2 className={styles.relatedTitle}>Other {doc.specialty} Specialists</h2>
            <div className={styles.relatedGrid}>
              {relatedDocs.map(rd => (
                <Link key={rd.id} href={`/doctors/${rd.id}`} className={styles.relatedCard}>
                  <div className={styles.relatedAvatar}>
                    {rd.name.split(' ').slice(1, 3).map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className={styles.relatedName}>{rd.name}</p>
                    <p className={styles.relatedSpec}>{rd.title}</p>
                    <p className={styles.relatedFee}>৳{rd.fee} · ⭐ {rd.rating}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
