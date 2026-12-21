import Reveal from './Reveal.jsx'
import SmartLink from './SmartLink.jsx'

const ico = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, viewBox: '0 0 24 24' }
const places = [
  { key: 'homes', name: 'Homes', line: 'Know who is at your door before you open it, even when you are not home.', svg: <svg {...ico}><path d="M3 11 12 3l9 8M5 9.500V21h14V9.500M10 21v-6h4v6" /></svg>, big: true },
  { key: 'estates', name: 'Estates', line: 'Replace the paper log book with requests and records the whole gate can trust.', svg: <svg {...ico}><path d="M3 21h18M5 21V8l5-3v16M14 21V11l5 2v8M8 10v.01M8 14v.01" /></svg>, to: '/solutions/estates' },
  { key: 'hotels', name: 'Hotels', line: 'Keep guests and day visitors moving without crowding the front desk.', svg: <svg {...ico}><path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14M2 20h20M9 8h.01M15 8h.01M9 12h.01M15 12h.01M10 20v-4h4v4" /></svg>, to: '/solutions/hotels' },
  { key: 'hospitals', name: 'Hospitals', line: 'Welcome families while protecting patients and restricted wards.', svg: <svg {...ico}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M12 8v8M8 12h8" /></svg>, to: '/solutions/hospitals' },
  { key: 'companies', name: 'Companies', line: 'Tell the right host the moment a client walks in. No sign-in sheets.', svg: <svg {...ico}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></svg>, to: '/solutions/companies' },
]

export default function WhoFor() {
  return (
    <section className="section who" id="solutions">
      <div className="container">
        <Reveal className="who-head">
          <h2>Built for every kind of gate.</h2>
          <p>One app, whether you guard a front door or a whole estate.</p>
        </Reveal>
        <div className="who-grid">
          {places.map((p, i) => {
            const Tag = p.to ? SmartLink : 'div'
            return (
              <Reveal key={p.key} delay={i * 0.05} className={`who-tile who-${p.key} ${p.big ? 'big' : ''}`}>
                <Tag {...(p.to ? { href: p.to } : {})} className="who-in">
                  <span className="who-ico">{p.svg}</span>
                  <h3>{p.name}</h3>
                  <p>{p.line}</p>
                  {p.to && <span className="who-go" aria-hidden="true">Learn more ›</span>}
                </Tag>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
