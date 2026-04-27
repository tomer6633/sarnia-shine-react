import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'
import { business } from '../data/BusinessData'

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([])
  useEffect(() => {
    if (heroRef.current) heroRef.current.style.backgroundImage = `url('${business.heroImage}')`
    const obs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { (e.target as HTMLElement).style.opacity = '1'; (e.target as HTMLElement).style.transform = 'translateY(0)' }
    }), { threshold: 0.1 })
    cardsRef.current.forEach(el => { if (el) { el.style.opacity = '0'; el.style.transform = 'translateY(28px)'; el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'; obs.observe(el) } })
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <div className="hero" ref={heroRef}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(135deg, rgba(26,42,74,0.90) 0%, rgba(26,42,74,0.55) 100%)' }} />
        <div className="hero-content">
          <div className="hero-badge" style={{ background: '#00a8cc' }}>Sarnia's Professional Cleaning Service</div>
          <h1>Make Your Home <span style={{ color: '#00a8cc' }}>Shine</span> Again</h1>
          <p>Deep cleans, weekly maintenance, move-in/out, and post-renovation — reliable cleaning you can count on.</p>
          <div className="hero-buttons">
            <a href={`tel:${business.phone}`} className="btn-primary" style={{ background: '#00a8cc' }}>{business.phoneDisplay}</a>
            <a href="#services" className="btn-outline">Our Services</a>
          </div>
        </div>
      </div>

      <div className="stats-bar" style={{ background: '#00a8cc' }}>
        <div className="stat-item"><div className="stat-number">5.0★</div><div className="stat-label">Rated</div></div>
        <div className="stat-item"><div className="stat-number">Open</div><div className="stat-label">24 Hours</div></div>
        <div className="stat-item"><div className="stat-number">Free</div><div className="stat-label">Estimates</div></div>
        <div className="stat-item"><div className="stat-number">Local</div><div className="stat-label">Sarnia Based</div></div>
      </div>

      <section id="services" className="section">
        <div className="container">
          <div className="section-header">
            <h2 style={{ color: '#1a2a4a' }}>Cleaning Services</h2>
            <p>From weekly visits to one-time deep cleans — Sarnia Shine delivers every time.</p>
          </div>
          <div className="services-grid">
            {business.services.map((s, i) => (
              <Link key={s.id} to={`/service/${s.id}`} className="service-card" ref={el => { cardsRef.current[i] = el }}>
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className="service-card-body">
                  <h3 style={{ color: '#1a2a4a' }}>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className="service-card-arrow" style={{ color: '#00a8cc' }}>See Details →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="review-section" style={{ background: '#1a2a4a' }}>
        <div className="review-stars">★★★★★</div>
        <div className="review-text">"{business.recentReview}"</div>
        <div className="review-author">— {business.reviewerName}</div>
        <div className="review-rating" style={{ color: '#00a8cc' }}>5 Stars · Sarnia's trusted cleaning team</div>
      </div>

      <section className="section section-alt" style={{ background: '#e8f7fb' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-img">
              <img src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&q=80" alt="Sarnia Shine Services" />
            </div>
            <div className="about-content">
              <h2 style={{ color: '#1a2a4a' }}>Sarnia's Cleaning Specialists</h2>
              <p>Sarnia Shine Services brings experience, organization, and a genuine commitment to detail to every home they clean.</p>
              <p>Their Instagram is full of before/after results because they're proud of the work — and the results speak for themselves.</p>
              <ul className="trust-list">
                <li>Open 24 hours for flexible bookings</li>
                <li>Deep, maintenance, move-in/out cleaning</li>
                <li>Post-renovation specialists</li>
                <li>Safe, professional products</li>
                <li>Serving Sarnia & Lambton County</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-section" style={{ background: '#1a2a4a' }}>
        <div className="container">
          <h2>Book Your Cleaning Today</h2>
          <p>Call or text — Sarnia Shine responds fast and books you in quickly.</p>
          <a href={`tel:${business.phone}`} className="contact-phone" style={{ background: '#00a8cc' }}>{business.phoneDisplay}</a>
          <div className="contact-sub">Sarnia & Lambton County · Weekly, biweekly, or one-time</div>
        </div>
      </div>

      <footer style={{ background: '#111', color: '#aaa', padding: '32px 20px', textAlign: 'center', fontSize: '0.85rem' }}>
        <p>{business.name} · {business.city} · <a href={`tel:${business.phone}`} style={{ color: '#00a8cc' }}>{business.phoneDisplay}</a></p>
        <p style={{ marginTop: 8 }}>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
      </footer>
      <TapToCall />
    </>
  )
}
