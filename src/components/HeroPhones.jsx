import PhoneFrame from './PhoneFrame.jsx'

// The main loop: a visitor scans (left), you run it all from home (centre),
// and your QR is what they scan (right). The row fades into the page so the crop never shows.
export default function HeroPhones() {
  return (
    <div className="hp" role="group" aria-label="Screens from the Nokless app">
      <div className="hp-glow" aria-hidden="true" />
      <div className="hp-row">
        <div className="hp-phone hp-left"><PhoneFrame depth src="/screens/scan.png" width="720" height="1455" alt="Scanning a Nokless QR at the gate to request entry" /></div>
        <div className="hp-phone hp-main"><PhoneFrame priority bg="#ffffff" src="/screens/home.jpg" width="720" height="1455" alt="The Nokless home screen with invites, calls, emergency and quick actions" /></div>
        <div className="hp-phone hp-right"><PhoneFrame depth src="/screens/qr.png" width="720" height="1455" alt="Your Nokless QR, the code a visitor scans to reach you" /></div>
      </div>
    </div>
  )
}
