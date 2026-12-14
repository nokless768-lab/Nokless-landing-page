import { socials } from '../lib/contact.js'
import SocialIcon from './SocialIcon.jsx'

export default function Social() {
  return (
    <section className="section social" id="follow">
      <div className="container">
        <h2>Catch Nokless in the wild.</h2>
        <div className="social-grid">
          {socials.map((s, i) => (
            <a key={s.name} className={`social-tile t${i} rv`} style={{ '--d': `${i * 90}ms` }} href={s.href} target="_blank" rel="noopener noreferrer">
              <span className="social-icon"><SocialIcon name={s.name} size={26} /></span>
              <strong>{s.name}</strong>
              <span className="social-cta">{s.cta} <i aria-hidden="true">↗</i></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
