import { useEffect, useRef, useState } from 'react'

const queue = [
  { who: 'Tunde Adeyemi', first: 'Tunde', note: 'Delivery for Flat 4B', where: 'Main gate', time: '10:30' },
  { who: 'Chioma Nwosu', first: 'Chioma', note: 'Visiting Flat 12', where: 'Side gate', time: '10:34' },
  { who: 'Dr. Femi Alade', first: 'Dr. Alade', note: 'Meeting at Reception', where: 'Lobby', time: '10:41' },
  { who: 'Bisi Lawal', first: 'Bisi', note: 'Plumber for Flat 7', where: 'Main gate', time: '10:47' },
]

// The brand mark is the gate: two halves of the real logo slide apart when a visit is approved.
export default function GatePhone() {
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [auto, setAuto] = useState(true)
  const [paused, setPaused] = useState(false)
  const [count, setCount] = useState(3)
  const r = queue[i]
  const calm = useRef(false)

  useEffect(() => { calm.current = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches; if (calm.current) setAuto(false) }, [])
  useEffect(() => {
    if (paused && auto) return undefined
    const t = answer === null
      ? (auto ? setTimeout(() => { setAnswer('Approved'); setCount((c) => c + 1) }, 3400) : null)
      : setTimeout(() => { setAnswer(null); setI((n) => (n + 1) % queue.length) }, 2400)
    return () => clearTimeout(t)
  }, [answer, auto, paused, i])

  const respond = (v) => { setAuto(false); setAnswer(v); if (v === 'Approved') setCount((c) => c + 1) }
  const open = answer === 'Approved'

  return (
    <div className="phone-stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="phone-hex" aria-hidden="true" />
      <div className="phone">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-screen" key={i}>
          <div className={`gate-mark ${open ? 'is-open' : ''}`} aria-hidden="true">
            <img src="/nokless-mark.webp" alt="" width="192" height="192" decoding="async" /><img src="/nokless-mark.webp" alt="" width="192" height="192" decoding="async" />
          </div>
          <p className="phone-meta"><span className={`live-dot ${answer ? 'is-still' : ''}`} aria-hidden="true" />{answer ? answer : `${r.where} · ${r.time}`}</p>
          <h2 className="phone-name">{r.who}</h2>
          <p className="phone-note">{answer ? (open ? `${r.first} is let in. Visit saved.` : `${r.first} is turned away. Visit saved.`) : r.note}</p>
          <div className="phone-actions" aria-live="polite">
            <button type="button" disabled={!!answer} onClick={() => respond('Approved')}>Let in</button>
            <button type="button" disabled={!!answer} onClick={() => respond('Declined')} className="is-alt">Decline</button>
          </div>
          <p className="phone-count"><strong>{count}</strong> visits logged today</p>
        </div>
      </div>
      <p className="demo-note phone-caption">{auto ? 'Plays on its own. Tap to take over.' : 'Your call.'} Sample data.</p>
    </div>
  )
}
