import Reveal from './Reveal.jsx'
import PhoneFrame from './PhoneFrame.jsx'

const approach = [
  ['Less hardware', 'No intercoms, readers or wiring to install.'],
  ['Simple access', 'Invite, approve and check in from one app.'],
  ['Safer days', 'Software that keeps you connected to people who care.'],
]

export default function Beyond() {
  return (
    <section className="section beyond" id="about">
      <div className="container">
        <Reveal className="beyond-head">
          <h2>Beyond the gate.</h2>
            <p className="beyond-lede"><strong>Nokless Technologies Limited</strong> builds simpler, safer ways to manage access, for homes, businesses, estates, hotels and offices. And we are growing it into a place where people find trusted help close by.</p>
        </Reveal>
        <div className="beyond-grid">
          <ul className="beyond-points">
            {approach.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={0.08 * i}><b>{t}</b><span>{d}</span></Reveal>
            ))}
          </ul>

        <Reveal className="beyond-stage" delay={0.1}>
          <div className="beyond-glow" aria-hidden="true" />
          <div className="beyond-phone bp-a"><PhoneFrame bg="#ffffff" src="/screens/services.jpg" width="720" height="1455" alt="Nokless services: find plumbers, tutors, hair dressers and more" /></div>
          <div className="beyond-phone bp-b"><PhoneFrame bg="#5b4ee8" src="/screens/wallet.png" width="720" height="1455" alt="The Nokless wallet with tokens and the emergency button" /></div>
        </Reveal>
        </div>
      </div>
    </section>
  )
}
