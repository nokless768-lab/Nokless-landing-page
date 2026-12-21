import { useState } from 'react'
import Reveal from './Reveal.jsx'

const faqs = [
  ['What is Nokless?', 'Nokless is a hardware-free access management platform that helps homes, businesses, estates, hotels, hospitals and organizations manage visitors, communication and access through one digital platform.'],
  ['Do I need to install hardware?', 'No. Nokless is a software-first platform, so you can introduce a digital access workflow without a complicated physical installation.'],
  ['Who is Nokless for?', 'Individual properties and growing organizations with multiple locations, including homes, estates, hotels, hospitals and companies.'],
  ['Can Nokless help find missing persons or vehicles?', 'Yes, it can help, as long as the missing person or vehicle has been registered on the app. We can help, but not 100% guarantee. If someone is missing or a vehicle is stolen, you can as well report to the police while we also help with the search.'],
  ['How will pricing work?', 'The product is being shaped around two simple models: flexible usage-based access for lighter needs and a predictable subscription for teams or organizations with recurring volume. Final plan details will be announced soon.'],
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section faq" id="faq">
      <div className="container">
        <Reveal className="faq-head">
          <h2>Good to know.</h2>
          <p>Still curious? Join the newsletter and we will keep you close to the launch.</p>
          <a href="#newsletter" className="faq-link">Join the newsletter <span aria-hidden="true">›</span></a>
        </Reveal>
        <div className="faq-stack">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.05} className={`faq-card ${open === i ? 'open' : ''}`}>
              <h3><button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`faq-${i}`}><span>{q}</span><i aria-hidden="true" /></button></h3>
              <div className="faq-body" id={`faq-${i}`} role="region"><div><p>{a}</p></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
