import { useEffect, useRef, useState } from 'react'
import SmartLink from './SmartLink.jsx'
import { solutions } from '../lib/solutions.js'

const order = ['estates', 'hotels', 'hospitals', 'companies']
const list = order.map((k) => solutions.find((x) => x.slug === k))

// Scroll drives every scene through one number, --t (0 to 1), so a visit plays
// as fast or slow as you scroll. Legs only swing while the page is moving.
const Person = ({ c = '#3b41e1', box }) => (
  <g className="who"><ellipse rx="15" ry="3.5" fill="#000" opacity=".28" />
    <g className="leg l1"><rect x="-5" y="-22" width="5" height="22" rx="2.5" fill="#14153d" /></g>
    <g className="leg l2"><rect x="0" y="-22" width="5" height="22" rx="2.5" fill="#2c2e78" /></g>
    <rect x="-8" y="-46" width="16" height="28" rx="7" fill={c} />
    <g className="arm"><rect x="-3" y="-44" width="6" height="20" rx="3" fill={c} stroke="#14153d" strokeOpacity=".35" /></g>
    {box && <rect x="4" y="-36" width="14" height="14" fill="#ffc629" stroke="#14153d" strokeWidth="1.2" />}
    <circle cy="-54" r="7.5" fill="#8a5a3c" /><path d="M-7.5 -56a7.5 7.5 0 0 1 15 0z" fill="#14153d" /></g>
)
const Walk = ({ x = 30, stop = 300, dx = 70, dy = -44, sh = 0.6, ...p }) => (
  <g transform={`translate(${x} 372)`}><g className="walker" style={{ '--stop': `${stop}px`, '--dx': `${dx}px`, '--dy': `${dy}px`, '--sh': sh }}><Person {...p} /></g></g>
)
const Leaf = ({ x, w = 30, dir, f = '#5a60f0', y = 272, h = 58 }) => <rect className={dir < 0 ? 'dl' : 'dr'} x={x} y={y} width={w} height={h} fill={f} opacity=".75" style={{ '--w': `${w}px` }} />
const Door = ({ f }) => <><rect x="370" y="272" width="60" height="58" fill="#ffc629" opacity=".3" /><Leaf x={370} dir={-1} f={f} /><Leaf x={400} dir={1} f={f} /></>
const Note = ({ a, b }) => (
  <g className="note"><rect x="250" y="22" width="300" height="46" rx="23" fill="#14153d" /><circle cx="276" cy="45" r="7" fill="#ffc629" />
    <text className="na" x="294" y="50" fontSize="15" fontWeight="600" fill="#fff">{a}</text>
    <text className="nb" x="294" y="50" fontSize="15" fontWeight="600" fill="#5de2a3">{b}</text></g>
)
const Ground = ({ f = '#14153d', r = '#0c0d2b', y = 330 }) => <><rect y={y} width="800" height={420 - y} fill={f} /><rect y="392" width="800" height="28" fill={r} /><line x1="0" x2="800" y1="406" y2="406" stroke="#fff" strokeOpacity=".18" strokeWidth="2" strokeDasharray="30 24" /></>
const Spill = () => <path d="M370 330L322 420H478L430 330Z" fill="#ffc629" opacity=".16" />
const Win = ({ x, y, lit, d = 0, f = '#2c2e63', w = 28, h = 22 }) => <g><rect x={x} y={y} width={w} height={h} rx="3" fill={f} />{lit && <rect className="tw" x={x} y={y} width={w} height={h} rx="3" fill="#ffc629" style={{ animationDelay: `${d}s` }} />}</g>
const Lit = (p) => <rect className="lit" width="28" height="22" rx="3" fill="#ffc629" {...p} />

const scenes = {
  Estates: <>
    <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1c59" /><stop offset=".55" stopColor="#7a4491" /><stop offset="1" stopColor="#f2a65a" /></linearGradient></defs>
    <rect width="800" height="330" fill="url(#g1)" /><circle cx="590" cy="270" r="66" fill="#ffd9a0" opacity=".5" />
    {[[70, 225], [745, 210]].map(([x, y]) => <g key={x} className="sway" style={{ transformOrigin: `${x}px 330px` }}><path d={`M${x} 330Q${x + 16} ${y + 50} ${x - 4} ${y}`} stroke="#0f1033" strokeWidth="8" fill="none" />{[-30, 10, 50, 130, 170, 210].map((r) => <ellipse key={r} cx={x + 26} cy={y} rx="36" ry="6" fill="#0f1033" transform={`rotate(${r} ${x - 4} ${y})`} />)}</g>)}
    {[[150, 205, 90], [575, 195, 100], [690, 218, 70]].map(([x, y, w], i) => <g key={x}><rect x={x} y={y} width={w} height={330 - y} fill="#14153d" /><path d={`M${x - 8} ${y}L${x + w / 2} ${y - 34}L${x + w + 8} ${y}Z`} fill="#0f1033" /><Win x={x + 14} y={y + 22} lit d={i * 1.3} f="#14153d" /><Win x={x + w - 42} y={y + 22} lit={i !== 1} d={i} f="#14153d" /></g>)}
    <rect y="268" width="800" height="62" fill="#2a2c78" /><rect y="264" width="800" height="6" fill="#3b41e1" />
    <rect x="335" y="270" width="130" height="60" fill="#14153d" /><path d="M345 330L385 282H415L455 330Z" fill="#4a4cae" opacity=".55" />
    <Leaf x={335} w={65} dir={-1} y={262} h={68} f="#3b41e1" /><Leaf x={400} w={65} dir={1} y={262} h={68} f="#5a60f0" />
    {[326, 474].map((x) => <g key={x}><rect x={x - 7} y="240" width="14" height="90" fill="#3a3c8c" /><circle className="pulse" cx={x} cy="236" r="26" fill="#ffc629" opacity=".3" /><circle cx={x} cy="236" r="5" fill="#fff6c9" /></g>)}
    <Ground /><g className="bus"><rect y="374" width="116" height="38" rx="7" fill="#ffc629" /><rect y="390" width="116" height="6" fill="#14153d" />{[10, 38, 66, 90].map((x) => <rect key={x} x={x} y="380" width="20" height="9" fill="#14153d" opacity=".75" />)}{[24, 92].map((x) => <circle key={x} cx={x} cy="412" r="8" fill="#0c0d2b" />)}</g>
    <Walk box c="#3b41e1" /><Note a="Tunde · Delivery · Main gate" b="Approved by the host" /></>,
  Hotels: <>
    <defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0c2e" /><stop offset="1" stopColor="#262880" /></linearGradient></defs>
    <rect width="800" height="330" fill="url(#g2)" />
    {Array.from({ length: 26 }, (_, i) => <circle key={i} className="tw" cx={(i * 97) % 800} cy={(i * 41) % 150 + 8} r={i % 3 ? 1.2 : 2} fill="#fff" style={{ animationDelay: `${i * 0.37}s` }} />)}
    <circle cx="700" cy="70" r="20" fill="#fff6d6" opacity=".9" />
    <rect x="180" y="62" width="440" height="268" fill="#1e2066" />
    {Array.from({ length: 45 }, (_, n) => { const i = n % 9, j = Math.floor(n / 9); return <Win key={n} x={198 + i * 46} y={84 + j * 42} lit={(i * 7 + j * 3) % 5 < 2} d={(n % 7) * 0.8} /> })}
    <Lit x="336" y="126" />
    <text className="pulse" x="400" y="48" textAnchor="middle" fontSize="22" fontWeight="800" letterSpacing="8" fill="#ffc629">HOTEL</text>
    <rect x="345" y="262" width="110" height="9" fill="#ffc629" /><Ground /><Spill /><Door f="#8c91ee" />
    {[300, 500].map((x) => <g key={x}><rect x={x} y="290" width="4" height="40" fill="#3a3c8c" /><circle className="pulse" cx={x + 2} cy="288" r="18" fill="#ffc629" opacity=".28" /></g>)}
    <Walk c="#ffc629" x={30} stop={300} /><Note a="Guest · Front desk" b="Checked in · Room 7" /></>,
  Hospitals: <>
    <defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d0ff" /><stop offset="1" stopColor="#f3f1ff" /></linearGradient></defs>
    <rect width="800" height="330" fill="url(#g3)" /><circle cx="110" cy="80" r="34" fill="#fff6d6" />
    {[[540, 70], [150, 130]].map(([x, y]) => <ellipse key={x} className="cloud" cx={x} cy={y} rx="60" ry="14" fill="#fff" opacity=".8" />)}
    <rect x="170" y="96" width="460" height="234" fill="#eceeff" /><rect x="560" y="96" width="70" height="234" fill="#d9dcfb" /><rect x="170" y="96" width="460" height="14" fill="#c4c8f4" />
    {Array.from({ length: 24 }, (_, n) => { const i = n % 8, j = Math.floor(n / 8); return <Win key={n} x={196 + i * 52} y={130 + j * 46} f="#aeb4f0" h={30} /> })}
    <Lit x="352" y="130" height="30" />
    <rect x="372" y="112" width="56" height="2" fill="none" /><g transform="translate(400 70)"><rect x="-30" y="-24" width="60" height="48" rx="8" fill="#fff" /><path d="M-5 -16h10v11h11v10H5v11H-5V5H-16V-5H-5z" fill="#3b41e1" /></g>
    <Ground f="#b8bce8" r="#9da2dc" /><Door f="#8c91ee" />
    <rect x="334" y="284" width="22" height="34" rx="4" fill="#14153d" /><circle className="pulse" cx="345" cy="296" r="8" fill="none" stroke="#ffc629" strokeWidth="2" /><circle cx="345" cy="296" r="2.5" fill="#ffc629" />
    <Walk c="#3b41e1" x={30} stop={288} /><Note a="Visitor · ID scanned" b="Cleared for Ward 3" /></>,
  Companies: <>
    <defs><linearGradient id="g4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9c3ff" /><stop offset="1" stopColor="#f5f6ff" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
    <rect width="800" height="330" fill="url(#g4)" /><ellipse className="cloud" cx="620" cy="90" rx="70" ry="15" fill="#fff" opacity=".85" />
    <rect x="130" y="170" width="150" height="160" fill="#4b4fb8" /><rect x="520" y="140" width="160" height="190" fill="#4b4fb8" />
    <rect x="290" y="20" width="220" height="310" fill="#14153d" />
    {Array.from({ length: 56 }, (_, n) => { const i = n % 7, j = Math.floor(n / 7); return <rect key={n} x={302 + i * 30} y={34 + j * 34} width="24" height="26" rx="2" fill={(i + j) % 3 ? '#3b41e1' : '#5a60f0'} opacity={0.55 + ((i * 3 + j) % 4) * 0.12} /> })}
    <rect x="290" y="20" width="220" height="310" fill="url(#gl)" /><Lit x="332" y="104" />
    <path className="sig" d="M400 300C400 210 340 190 346 126" pathLength="1" fill="none" stroke="#ffc629" strokeWidth="3" strokeLinecap="round" />
    <Ground /><Spill /><Door f="#8c91ee" /><rect x="380" y="300" width="40" height="10" rx="2" fill="#ffc629" />
    <Walk c="#ffc629" x={30} stop={300} /><Note a="Client · Reception" b="Host notified · Floor 3" /></>,
}

export default function Spaces() {
  const [i, setI] = useState(0)
  const track = useRef(null)
  const stage = useRef(null)

  useEffect(() => {
    let frame = 0, timer = 0
    const update = () => {
      frame = 0
      const el = track.current; if (!el) return
      const r = el.getBoundingClientRect()
      const p = Math.min(0.9999, Math.max(0, -r.top / (r.height - window.innerHeight)))
      const x = p * list.length, k = Math.floor(x)
      stage.current.style.setProperty('--t', (x - k).toFixed(4))
      setI(k)
    }
    const onScroll = () => {
      stage.current?.classList.add('is-moving'); clearTimeout(timer); timer = setTimeout(() => stage.current?.classList.remove('is-moving'), 140)
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); clearTimeout(timer) }
  }, [])

  const jump = (k) => {
    const r = track.current.getBoundingClientRect()
    window.scrollTo({ top: window.scrollY + r.top + ((k + 0.5) / list.length) * (r.height - window.innerHeight) })
  }
  const s = list[i]
  return (
    <section className="spaces" id="solutions" ref={track}>
      <div className="spaces-sticky" ref={stage}>
        <div className="container spaces-grid">
          <div className="spaces-text">
            <h2>Built for different spaces.</h2>
            <div role="tablist" aria-label="Spaces">
              {list.map((x, n) => (
                <div key={x.slug} className={`space-tab ${n === i ? 'is-on' : ''}`}>
                  <button role="tab" aria-selected={n === i} onClick={() => jump(n)}>{x.name}</button>
                  {n === i && <div className="space-info"><p>{x.lede}</p><ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul><SmartLink className="text-link" href={`/solutions/${x.slug}`}>Nokless for {x.name}</SmartLink></div>}
                </div>
              ))}
            </div>
          </div>
          <div className="space-stage" role="img" aria-label={`Animation: a visitor arrives at a ${s.name.toLowerCase().replace(/s$/, '')} and is let in as you scroll`}>
            {list.map((x, n) => <svg key={x.slug} className={`scene ${n === i ? 'on' : ''}`} viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{scenes[x.name]}</svg>)}
          </div>
        </div>
      </div>
    </section>
  )
}
