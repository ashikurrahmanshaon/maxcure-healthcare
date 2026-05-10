'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { doctors, specialties } from '@/data/doctors';
import styles from './catalog.module.css';

export default function DoctorCatalogPage() {
  const [activeSpecialty, setActiveSpecialty] = useState('all');
  const [search, setSearch] = useState('');
  const [availableOnly, setAvailableOnly] = useState(false);

  const filtered = useMemo(() => {
    return doctors.filter(d => {
      const matchSpec = activeSpecialty === 'all' || d.specialtySlug === activeSpecialty;
      const matchSearch = search === '' ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.specialty.toLowerCase().includes(search.toLowerCase()) ||
        d.hospital.toLowerCase().includes(search.toLowerCase());
      const matchAvail = !availableOnly || d.available;
      return matchSpec && matchSearch && matchAvail;
    });
  }, [activeSpecialty, search, availableOnly]);

  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <p className="section-label">Doctor Catalog</p>
          <h1 className={styles.heroTitle}>
            Find the Right Doctor<br />
            <span className="text-gradient">In Under 60 Seconds</span>
          </h1>
          <p className={styles.heroSub}>
            Browse 200+ verified Bangladeshi specialists. Filter by specialty, language, and availability.
          </p>
          {/* Search bar */}
          <div className={styles.searchBar}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.searchIcon}>
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder="Search by name, specialty or hospital..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            {search && (
              <button onClick={() => setSearch('')} className={styles.clearBtn}>✕</button>
            )}
          </div>
        </div>
      </section>

      <div className="container">
        {/* Filter strip */}
        <div className={styles.filterRow}>
          <div className={styles.specialtyPills}>
            {specialties.map(s => (
              <button
                key={s.slug}
                onClick={() => setActiveSpecialty(s.slug)}
                className={`${styles.pill} ${activeSpecialty === s.slug ? styles.pillActive : ''}`}
              >
                <span>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={e => setAvailableOnly(e.target.checked)}
              className={styles.toggleInput}
            />
            <span className={styles.toggleTrack}></span>
            <span className={styles.toggleLabel}>Available today</span>
          </label>
        </div>

        {/* Results count */}
        <p className={styles.resultCount}>
          Showing <strong>{filtered.length}</strong> doctor{filtered.length !== 1 ? 's' : ''}
          {activeSpecialty !== 'all' ? ` in ${specialties.find(s => s.slug === activeSpecialty)?.label}` : ''}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <p>🔍 No doctors found for your search. Try a different specialty or name.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map(doc => (
              <Link key={doc.id} href={`/doctors/${doc.id}`} className={styles.card}>
                {/* Avatar */}
                <div className={styles.cardTop}>
                  <div className={styles.avatar}>
                    {doc.name.split(' ').slice(1, 3).map(n => n[0]).join('')}
                  </div>
                  <div className={`${styles.availBadge} ${doc.available ? styles.availGreen : styles.availGray}`}>
                    <span className={styles.availDot}></span>
                    {doc.available ? 'Available' : 'Busy'}
                  </div>
                </div>

                <h3 className={styles.docName}>{doc.name}</h3>
                <p className={styles.docTitle}>{doc.title}</p>

                <div className={styles.specTag}>
                  {specialties.find(s => s.slug === doc.specialtySlug)?.icon} {doc.specialty}
                </div>

                <p className={styles.hospital}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                  {doc.hospital}
                </p>

                <div className={styles.meta}>
                  <span>⭐ {doc.rating} ({doc.reviews})</span>
                  <span>🏥 {doc.experience} yrs</span>
                  <span>৳{doc.fee}</span>
                </div>

                <div className={styles.nextSlot}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Next: {doc.nextSlot}
                </div>

                <div className={styles.cardBtn}>Book Appointment →</div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
