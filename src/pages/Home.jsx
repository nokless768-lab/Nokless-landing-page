import { useState } from 'react'
import SiteNav from '../components/SiteNav.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Logo from '../components/Logo.jsx'
import HeroPhones from '../components/HeroPhones.jsx'
import PocketGate from '../components/PocketGate.jsx'
import Social from '../components/Social.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import Features from '../components/Features.jsx'
import WhoFor from '../components/WhoFor.jsx'
import Safety from '../components/Safety.jsx'
import Beyond from '../components/Beyond.jsx'
import Pricing from '../components/Pricing.jsx'
import Faq from '../components/Faq.jsx'
import Reveal from '../components/Reveal.jsx'
import PhoneFrame from '../components/PhoneFrame.jsx'
import { useRevealAll } from '../lib/useSiteFx.js'


export default function Home() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  useRevealAll()

  const [status, setStatus] = useState('idle')
  // The address is posted to the Nokless API. Set VITE_NEWSLETTER_URL at build
  // time to the live endpoint. Until it exists the form says so honestly,
  // rather than pretending the address was saved.
  async function handleNewsletter(event) {
    event.preventDefault()
    const value = email.trim()
    const url = import.meta.env.VITE_NEWSLETTER_URL
    if (!value) return
    if (!url) { setStatus('error'); return }
    setStatus('sending')
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: value, source: 'landing-page' }) })
      if (!res.ok) throw new Error(String(res.status))
      setSubscribed(true)
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="site-shell">
      <SiteNav />

      <main>
        <section className="hero">
          <div className="container hero-center">
            <h1><span className="line"><span>Nobody Gets In</span></span> <span className="line"><span>Unless You Say So<span className="stop">.</span></span></span></h1>
            <p className="hero-lede">See who’s at your gate and let them in or turn them away, right from your phone.</p>
            <div className="hero-actions">
              <a className="play-btn" href="#download" aria-label="Get Nokless on Google Play">
                <svg viewBox="0 0 24 26" width="22" height="24" aria-hidden="true"><path d="M1.2.6 13.6 13 1.2 25.4A1.700 1.700 0 0 1 .5 24V2c0-.6.3-1.100.7-1.400Z" fill="#00d7fe"/><path d="m17.800 8.800-4.200 4.200 4.200 4.200 5-2.800c1.400-.8 1.400-2 0-2.800Z" fill="#ffce00"/><path d="M13.600 13 1.200 25.400c.5.400 1.200.400 2-.1l14.600-8.300Z" fill="#ff3a44"/><path d="M13.600 13 17.800 8.800 3.200.6C2.400.1 1.700.1 1.200.6Z" fill="#00f076"/></svg>
                <span><small>Get it on</small>Google Play</span>
              </a>
              <a className="ghost-btn" href="#why-nokless">See how it works <span className="ghost-arrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span></a>
            </div>
          </div>
          <HeroPhones />
        </section>

        <Features />

        <HowItWorks />

        <WhoFor />

        <PocketGate />

        <Safety />

        <Beyond />

        <Pricing />

        <Faq />

        <Social />

        <section className="download" id="download">
          <Reveal className="container">
            <Logo on="dark" />
            <h2>Smarter access starts here.</h2>
            <p>Get started with Nokless and be first to experience hardware-free visitor and access management for your property or organization.</p>
            <a className="button button-light dl-btn" href="mailto:info@nokless.com?subject=Nokless app access">Request app access</a>
          </Reveal>
          <div className="dl-phones" aria-hidden="true">
            <div className="dl-phone dl-a"><PhoneFrame bg="#ffffff" src="/screens/qr.png" width="400" height="1000" alt="" /></div>
            <div className="dl-phone dl-b"><PhoneFrame bg="#ffffff" src="/screens/scan.png" width="498" height="1012" alt="" /></div>
          </div>
        </section>

        <section className="section newsletter" id="newsletter">
          <div className="container split">
            <h2>Useful updates. No noise.</h2>
            <div>
              {subscribed ? (
                <div className="success-message" role="status"><strong>You’re on the list.</strong><p>We’ll keep you posted on app access and organization features.</p></div>
              ) : (
                <form className="newsletter-form" onSubmit={handleNewsletter}>
                  <label htmlFor="email">Your email address</label>
                  <div>
                    <input id="email" type="email" required placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <button type="submit" className="button button-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Subscribe'}</button>
                  </div>
                  {status === 'error' && <p className="form-error" role="alert">We could not add you just now. Please try again soon or email info@nokless.com.</p>}
                  <small>By subscribing, you agree to receive occasional Nokless updates.</small>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
