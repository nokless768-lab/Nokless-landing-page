// A radar sweep that "finds" a registered person and a registered vehicle.
export default function Missing() {
  return (
    <section className="section missing" id="find">
      <div className="container missing-grid">
        <div>
          <h2>And when something goes missing.</h2>
          <p className="missing-lede">Nokless can help users find missing persons and vehicles, as long as they have been registered on the app.</p>
          <ul className="missing-chips"><li>Missing persons</li><li>Vehicles</li><li>Registered on the app</li></ul>
          <p className="missing-note"><strong>We can help, but not 100% guarantee.</strong> If someone is missing or a vehicle is stolen, you can as well report to the police while we also help with the search.</p>
        </div>
        <div className="radar" role="img" aria-label="Radar animation finding a registered person and a registered vehicle">
          <svg viewBox="0 0 400 400" aria-hidden="true">
            <defs><linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a5b4fc" stopOpacity="0" /><stop offset="1" stopColor="#a5b4fc" stopOpacity=".55" /></linearGradient></defs>
            {[60, 120, 180].map((r) => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#3b41e1" strokeWidth="1.5" opacity={r === 180 ? 0.9 : 0.5} />)}
            <path d="M200 20V380M20 200H380" stroke="#3b41e1" strokeWidth="1" opacity=".4" />
            <g className="sweep"><path d="M200 200L200 20A180 180 0 0 0 73 73Z" fill="url(#sw)" /></g>
            <g transform="translate(275 118)"><circle className="ping" r="16" fill="none" stroke="#a5b4fc" strokeWidth="2" style={{ animationDelay: '3.7s' }} /><circle r="9" fill="#a5b4fc" /><circle cy="-3" r="3" fill="#0f1033" /><path d="M-5 6a5 5 0 0 1 10 0z" fill="#0f1033" /></g>
            <g transform="translate(125 280)"><circle className="ping" r="16" fill="none" stroke="#a5b4fc" strokeWidth="2" style={{ animationDelay: '1.3s' }} /><rect x="-15" y="-8" width="30" height="14" rx="5" fill="#a5b4fc" /><rect x="-9" y="-13" width="18" height="8" rx="3" fill="#a5b4fc" /><circle cx="-8" cy="7" r="3.5" fill="#0f1033" /><circle cx="8" cy="7" r="3.5" fill="#0f1033" /></g>
            <circle cx="200" cy="200" r="7" fill="#fff" />
          </svg>
          <span className="radar-tag a">Registered person</span><span className="radar-tag b">Registered vehicle</span>
        </div>
      </div>
    </section>
  )
}
