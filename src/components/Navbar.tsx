import { business } from '../data/BusinessData'
export default function Navbar() {
  return (
    <nav style={{ background: '#1a2a4a' }}>
      <a href="/sarnia-shine-react/" className="nav-logo">Sarnia <span style={{ color: '#00a8cc' }}>Shine</span></a>
      <a href={`tel:${business.phone}`} className="nav-cta" style={{ background: '#00a8cc' }}>{business.phoneDisplay}</a>
    </nav>
  )
}
