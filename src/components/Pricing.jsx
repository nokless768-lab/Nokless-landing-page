import Reveal from './Reveal.jsx'

const ico = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, viewBox: '0 0 24 24' }

export default function Pricing() {
  return (
    <section className="section price" id="pricing">
      <div className="container">
        <Reveal className="price-head">
          <h2>Simple by design. Flexible by need.</h2>
          <p>Two clear ways to pay, so you can start light and grow when the work does.</p>
        </Reveal>
        <div className="price-grid">
          <Reveal className="price-card">
            <span className="price-ico"><svg {...ico}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg></span>
            <h3>Pay as you go</h3>
            <p>Use the access and visit tools you need, when you need them. A practical starting point for individuals and lighter usage.</p>
            <small>For occasional use. Details coming soon.</small>
          </Reveal>
          <Reveal className="price-card dark" delay={0.08}>
            <span className="price-ico"><svg {...ico}><path d="M4 12a8 8 0 0 1 14-5.300M20 12a8 8 0 0 1-14 5.300M18 3v4h-4M6 21v-4h4" /></svg></span>
            <h3>Subscription</h3>
            <p>Predictable access management for businesses with recurring visits and more people to coordinate.</p>
            <small>For growing teams. Monthly, details coming soon.</small>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
