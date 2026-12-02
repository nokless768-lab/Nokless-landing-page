import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import SmartLink from './SmartLink.jsx'

const LINKS = [
  { href: '/#why-nokless', label: 'Why Nokless' },
  { href: '/#solutions', label: 'Spaces' },
  { href: '/#about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/#pricing', label: 'Pricing' },
]
const SECTION_IDS = ['why-nokless', 'solutions', 'about', 'pricing']

// A floating dock: it collapses to the mark and one button while you scroll,
// opens back up when you reach for it, and a highlight follows the pointer.
export default function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [glow, setGlow] = useState({ x: 0, w: 0 })
  const { pathname } = useLocation()
  const links = useRef(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 40)
      if (pathname.startsWith('/blog')) setActive('/blog')
      else if (pathname === '/') {
        let current = ''
        for (const id of SECTION_IDS) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 200) current = `/#${id}` }
        setActive(current)
      } else setActive('')
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect()
        const offset = (r.top + r.height / 2 - window.innerHeight / 2) * Number(el.dataset.parallax)
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) rotate(${(offset * -0.12).toFixed(2)}deg)`
      })
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => { window.removeEventListener('scroll', request); window.removeEventListener('resize', request); cancelAnimationFrame(frame) }
  }, [pathname])

  const follow = (e) => setGlow({ x: e.currentTarget.offsetLeft, w: e.currentTarget.offsetWidth })

  return <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="dock">
        <SmartLink href="/" onClick={() => setOpen(false)} aria-label="Nokless home"><Logo on="dark" /></SmartLink>
        <nav className="dock-links" aria-label="Main" ref={links} onMouseLeave={() => setGlow((g) => ({ ...g, w: 0 }))}>
          <span className="dock-glow" aria-hidden="true" style={{ transform: `translateX(${glow.x}px)`, width: glow.w, opacity: glow.w ? 1 : 0 }} />
          {LINKS.map((l) => <SmartLink href={l.href} key={l.href} onMouseEnter={follow} onFocus={follow} className={active === l.href ? 'is-active' : ''} aria-current={active === l.href ? 'true' : undefined}>{l.label}</SmartLink>)}
        </nav>
        <SmartLink className="dock-cta" href="/#download" onClick={() => setOpen(false)}>Get started</SmartLink>
        <button type="button" className="dock-menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="dock-sheet" aria-label="Menu"><span /><span /></button>
      </div>
      {open && <nav className="dock-sheet" id="dock-sheet" aria-label="Menu">
        {LINKS.map((l) => <SmartLink href={l.href} onClick={() => setOpen(false)} key={l.href}>{l.label}</SmartLink>)}
      </nav>}
    </header>
    <div id="top" />
  </>
}
