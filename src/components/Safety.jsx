import Reveal from './Reveal.jsx'
import SmartLink from './SmartLink.jsx'

const tick = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>
const points = [
  ['You decide', 'Nobody comes in until you approve them. No request is let through on its own.'],
  ['Every visit is recorded', 'Who came, when and where, kept in one clear history you can look back on.'],
  ['People you trust, on call', 'Family, friends and the Nokless team can be alerted the moment you raise an alarm.'],
  ['No hardware to break', 'There is no intercom or card reader to tamper with. It all runs from your phone.'],
]

export default function Safety() {
  return (
    <section className="section safe" id="security">
      <div className="container">
        <Reveal className="safe-copy">
          <h2>Safe by design.</h2>
          <p>Security is the whole point, so it is built into how Nokless works, not added on.</p>
          <SmartLink className="safe-link" href="/privacy">Read how we handle your data <span aria-hidden="true">›</span></SmartLink>
        </Reveal>
        <ul className="safe-list">
          {points.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.07}>
              <span className="safe-tick">{tick}</span>
              <div><h3>{t}</h3><p>{d}</p></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
