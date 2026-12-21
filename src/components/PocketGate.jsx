import PhoneFrame from './PhoneFrame.jsx'
import Reveal from './Reveal.jsx'

// "Your gate in your pocket": the personal-safety side of Nokless. The phone is the
// emergency-ready home screen; the people who answer when you call sit around it.
const icon = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
const people = [
  { name: 'Family', svg: <svg {...icon}><circle cx="9" cy="8" r="3.2" /><path d="M3.500 19c.5-3.200 2.700-5 5.500-5s5 1.800 5.500 5" /><circle cx="17" cy="9" r="2.400" /><path d="M16 14.200c2.600.2 4.200 1.800 4.700 4.300" /></svg> },
  { name: 'Friends', svg: <svg {...icon}><path d="M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.400A4 4 0 0 1 19 10c0 5.600-7 10-7 10Z" /></svg> },
  { name: 'Nokless team', mark: true },
  { name: 'Lawyer', svg: <svg {...icon}><path d="M12 4v16M6 20h12M5 7h14M5 7l-2.500 6a3 3 0 0 0 5 0L5 7ZM19 7l-2.500 6a3 3 0 0 0 5 0L19 7Z" /></svg> },
  { name: 'Police', svg: <svg {...icon}><path d="M12 3l7 3v5c0 4.600-3 8.200-7 10-4-1.800-7-5.400-7-10V6l7-3Z" /><path d="m9 12 2.200 2.200L15.200 10" /></svg> },
]

export default function PocketGate() {
  return (
    <section className="pocket" id="in-your-pocket">
      <div className="container pocket-grid">
        <Reveal className="pocket-copy">
          <h2>Your gate in your <em>pocket.</em></h2>
          <p className="pocket-sub">Control who comes in and out, wherever you are.</p>
          <p className="pocket-body">Heading out for a visit or a ride? Take your people with you. Family, friends, the Nokless team, a lawyer and the police are one tap away, ready when you call, so help can reach you wherever you are. You are the boss, and they are at your service.</p>
          <p className="pocket-note"><span aria-hidden="true"><svg {...icon} width="16" height="16"><path d="M12 3l7 3v5c0 4.600-3 8.200-7 10-4-1.800-7-5.400-7-10V6l7-3Z" /></svg></span>Your well-being is our priority</p>
        </Reveal>
        <Reveal className="pocket-stage" delay={0.1}>
          <span className="pocket-ring r1" aria-hidden="true" />
          <span className="pocket-ring r2" aria-hidden="true" />
          <div className="pocket-phone">
            <PhoneFrame bg="#5b4ee8" src="/screens/wallet.png" width="498" height="1012" alt="The Nokless app with the red emergency button always in reach" />
          </div>
          <ul className="pocket-people">
            {people.map((p) => (
              <li key={p.name}>
                <span className="pocket-ico">{p.mark ? <img src="/nokless-mark.webp" alt="" width="20" height="20" /> : p.svg}</span>
                {p.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
