import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Logo from '../components/Logo.jsx'

// A shared Nokless link: https://www.nokless.com/invite/<id>
// On a phone with the app installed, Android hands the link straight to the app.
// Everywhere else this page tries to open the app, then offers the next step.
const ID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/
const isPhone = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '')

export default function Invite() {
  const { id = '' } = useParams()
  const valid = ID_PATTERN.test(id)
  const appLink = useMemo(() => `nokless://public-landing?invite=${encodeURIComponent(id)}`, [id])
  const [tried, setTried] = useState(false)

  useEffect(() => {
    if (!valid || !isPhone()) return undefined
    const open = setTimeout(() => { window.location.href = appLink }, 350)
    const settle = setTimeout(() => setTried(true), 2200)
    return () => { clearTimeout(open); clearTimeout(settle) }
  }, [valid, appLink])

  if (!valid) return <Navigate to="/" replace />

  const phone = isPhone()

  return (
    <main className="inv">
      <div className="inv-card">
        <Link to="/" aria-label="Nokless home" className="inv-logo"><Logo /></Link>
        <h1>{phone && !tried ? 'Opening Nokless' : 'Open this link in Nokless'}</h1>
        <p>
          {phone
            ? 'If the app does not open on its own, tap the button below. If you do not have Nokless yet, you can get access from us.'
            : 'This link is meant for a phone. Open it on the phone that has Nokless installed, or get access below.'}
        </p>
        {phone && (
          <a className="button button-primary inv-btn" href={appLink}>Open in the Nokless app</a>
        )}
        <a
          className={`button ${phone ? 'button-outline' : 'button-primary'} inv-btn`}
          href="mailto:info@nokless.com?subject=Nokless app access"
        >
          Get the Nokless app
        </a>
        <Link className="inv-home" to="/">Visit nokless.com</Link>
      </div>
    </main>
  )
}
