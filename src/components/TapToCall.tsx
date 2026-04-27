import { business } from '../data/BusinessData'
export default function TapToCall() {
  return (
    <div className="tap-to-call" style={{ background: '#00a8cc' }}>
      <a href={`tel:${business.phone}`}>📞 Book Your Cleaning Today</a>
    </div>
  )
}
