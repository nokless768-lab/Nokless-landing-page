import { useEffect } from 'react'

// Elements marked .rv fade and rise into place once, as they scroll into view.
// The hidden starting state only applies after this hook has run, so nothing
// stays invisible if JavaScript is unavailable. A scroll check backs up the
// IntersectionObserver so a fast scroll or an anchor jump can never leave a
// section blank: anything on screen, or already scrolled past, is revealed.
export function useRevealAll() {
  useEffect(() => {
    const root = document.documentElement
    const pending = () => Array.from(document.querySelectorAll('.rv:not(.in)'))
    const sweep = () => {
      const vh = window.innerHeight
      pending().forEach((el) => { if (el.getBoundingClientRect().top < vh * 0.94) el.classList.add('in') })
    }
    let raf = 0
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; sweep() }) }
    root.classList.add('rv-on')
    sweep()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('hashchange', onScroll)
    const t = setTimeout(sweep, 400)
    return () => { clearTimeout(t); cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); window.removeEventListener('hashchange', onScroll); root.classList.remove('rv-on') }
  }, [])
}
