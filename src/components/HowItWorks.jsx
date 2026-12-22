import PhoneFrame from './PhoneFrame.jsx'
import Reveal from './Reveal.jsx'

// Three steps, each with the real screen it happens on.
// Keeps id="why-nokless" because the nav, footer and hero button already link to it.
const steps = [
  { src: '/screens/qr.png', w: 720, h: 1455, alt: 'A permanent Nokless QR code for a home', title: 'Put up your code', body: 'Every home, gate or office gets one permanent Nokless QR. Print it and stick it on the gate. That is the whole setup.' },
  { src: '/screens/scan.png', w: 720, h: 1455, alt: 'A visitor scanning the Nokless QR code', title: 'They scan, you get the request', body: 'A visitor scans the code and asks to come in. The request reaches your phone straight away, with who it is and when.' },
  { src: '/screens/home.jpg', w: 720, h: 1455, alt: 'The Nokless home screen where you approve or decline visitors', title: 'You say yes or no', body: 'Let them in or turn them away. Every visit is logged, so you always know who came and who left.' },
]

export default function HowItWorks() {
  return (
    <section className="section hiw" id="why-nokless">
      <div className="container">
        <Reveal className="hiw-head">
          <h2>Someone arrives. You decide.</h2>
          <p>Three steps, all on your phone.</p>
        </Reveal>
        <ol className="hiw-steps">
          {steps.map((s, i) => (
            <Reveal as="li" className="hiw-card" delay={i * 0.08} key={s.title}>
              <div className="hiw-visual" aria-hidden={false}>
                <div className="hiw-phone"><PhoneFrame src={s.src} width={s.w} height={s.h} alt={s.alt} /></div>
              </div>
              <span className="hiw-num" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="hiw-none">
          <strong>No intercom, no wiring. Just your phone.</strong>
        </Reveal>
      </div>
    </section>
  )
}
