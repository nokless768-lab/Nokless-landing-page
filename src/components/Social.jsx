import { socials } from '../lib/contact.js'
import Reveal from './Reveal.jsx'
import SocialIcon from './SocialIcon.jsx'

export default function Social() {
  return (
    <section className="section social" id="follow">
      <div className="container">
        <h2>Catch Nokless in the wild.</h2>
        <div className="social-grid">
          {socials.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.08}><a className={`social-tile t${i}`} href={s.href} target="_blank" rel="noopener noreferrer">
              <span className="social-icon"><SocialIcon name={s.name} size={26} /></span>
              <strong>{s.name}</strong>
              <span className="social-cta">{s.cta} <i aria-hidden="true">↗</i></span>
            </a></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
