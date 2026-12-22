import { useEffect, useState } from 'react'
import Reveal from './Reveal.jsx'
import PhoneFrame from './PhoneFrame.jsx'

// A small simulated gate beside the real app screen. Every 2.4s the story
// moves on: someone asks to come in, then you let them in.
const visitors = [
  { name: 'Lucy Chen', role: 'Guest' },
  { name: 'Tunde A.', role: 'Delivery' },
  { name: 'Amaka O.', role: 'Family' },
]
const ico = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, viewBox: '0 0 24 24' }
const alertIcon = <svg {...ico}><path d="M12 3 2.500 19.500h19L12 3Z" /><path d="M12 10v4.500M12 17.500v.01" /></svg>
const qrIcon = <svg {...ico}><rect x="3.500" y="3.500" width="7" height="7" rx="1.500" /><rect x="13.500" y="3.500" width="7" height="7" rx="1.500" /><rect x="3.500" y="13.500" width="7" height="7" rx="1.500" /><path d="M14 14h2.500v2.500M20.500 14v.01M14 20.500h.01M17 20.500h3.500V18" /></svg>

const clock = (k) => `9:${String((20 + k) % 60).padStart(2, '0')}`
const eventAt = (k) => {
  const v = visitors[Math.floor(k / 2) % visitors.length]
  return k % 2 === 0 ? { k, t: clock(k), text: `${v.name} is at the gate` } : { k, t: clock(k), text: `You let ${v.name.split(' ')[0]} in`, ok: true }
}

export default function Features() {
  const [n, setN] = useState(1)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setN((x) => x + 1), 2400)
    return () => clearInterval(id)
  }, [])

  const vi = Math.floor(n / 2) % visitors.length
  const v = visitors[vi]
  const approved = n % 2 === 1
  const feed = Array.from({ length: Math.min(n + 1, 5) }, (_, i) => eventAt(n - i))

  return (
    <section className="section feat" id="features">
      <div className="container">
        <Reveal className="feat-card">
          <div className="feat-head">
            <h2>Everyone at your gate, in one app.</h2>
            <p>See who is at the door. Say yes or no from anywhere.</p>
            <a href="#why-nokless" className="feat-link">See how it works <span aria-hidden="true">›</span></a>
          </div>

          <div className="feat-stage">
            <div className="feat-left">
              <div className="feat-req">
                <div className="feat-req-top">
                  <div><strong>Gate request</strong><small>Chen Residence</small></div>
                  <span className={`feat-pill ${approved ? 'ok' : ''}`}>{approved ? 'Let in' : 'Waiting'}</span>
                </div>
                <div className="feat-who" key={vi}>
                  <i className="feat-av">{v.name[0]}</i>
                  <div><b>{v.name}</b><small>{v.role}</small></div>
                  <span className={`feat-state ${approved ? 'ok' : ''}`}><i />{approved ? 'Approved' : 'Asking to come in'}</span>
                </div>
              </div>
              <div className="feat-tiles">
                <div className="feat-tile"><span className="feat-tico">{alertIcon}</span><b>Emergency</b><small>One tap alert</small></div>
                <div className="feat-tile"><span className="feat-tico">{qrIcon}</span><b>Your QR</b><small>Print it once</small></div>
              </div>
            </div>

            <div className="feat-phone">
              <PhoneFrame bg="#ffffff" src="/screens/home.jpg" width="720" height="1455" alt="The Nokless home screen with invites, calls and emergency" />
            </div>

            <div className="feat-right">
              <div className="feat-feed-head"><b>Live at your gate</b><span className="feat-live"><i />Now</span></div>
              <ul className="feat-feed">
                {feed.map((r) => (
                  <li key={r.k} className={r.ok ? 'ok' : ''}><time>{r.t}</time><span>{r.text}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
