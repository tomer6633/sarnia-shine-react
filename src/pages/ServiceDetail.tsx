import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'
import { business } from '../data/BusinessData'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = business.services.find(s => s.id === id)
  if (!service) return <><Navbar /><div style={{ padding: '80px 20px', textAlign: 'center' }}><h2>Not found</h2><Link to="/" style={{ color: '#00a8cc' }}>← Back</Link></div></>
  return (
    <>
      <Navbar />
      <div className="detail-hero" style={{ background: '#1a2a4a' }}>
        <h1>{service.title}</h1><p>{service.description}</p>
      </div>
      <div className="detail-content">
        <Link to="/" className="back-btn" style={{ color: '#00a8cc' }}>← Back to Services</Link>
        <img src={service.image} alt={service.title} />
        <h2 style={{ color: '#1a2a4a' }}>What's Included</h2>
        <ul>{service.details.map((d, i) => <li key={i}>{d}</li>)}</ul>
        <div className="cta-block" style={{ background: '#e8f7fb' }}>
          <h3 style={{ color: '#1a2a4a' }}>Book This Service</h3>
          <p>Call Sarnia Shine today — fast response, flexible scheduling.</p>
          <a href={`tel:${business.phone}`} className="btn-primary" style={{ background: '#00a8cc' }}>{business.phoneDisplay}</a>
        </div>
      </div>
      <TapToCall />
    </>
  )
}
