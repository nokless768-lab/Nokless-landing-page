// A real app screenshot in an iPhone-style frame: titanium rim, black bezel,
// Dynamic Island. The Android status bar is cropped off each screenshot and a
// clean one is drawn here; `bg` matches the screen's top colour.
const SLICES = 20

export default function PhoneFrame({ src, alt, bg = '#fafbfd', tone = 'dark', width, height, priority = false, depth = false, children }) {
  return (
    <div className={`pf ${tone === 'light' ? 'pf-light' : ''}`}>
      {depth && (
        <span className="pf-depth" aria-hidden="true">
          {Array.from({ length: SLICES }, (_, i) => <i key={i} style={{ '--i': i + 1 }} />)}
        </span>
      )}
      <span className="pf-key pf-key-a" aria-hidden="true" />
      <span className="pf-key pf-key-b" aria-hidden="true" />
      <span className="pf-key pf-key-c" aria-hidden="true" />
      <span className="pf-key pf-key-d" aria-hidden="true" />
      <div className="pf-bezel">
        <div className="pf-screen" style={{ '--screen-bg': bg }}>
          <div className="pf-status" aria-hidden="true">
            <span>9:41</span>
            <span className="pf-icons">
              <svg viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.500" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.500" width="3" height="8.500" rx="1"/><rect x="13.500" y="0" width="3" height="11" rx="1"/></svg>
              <svg viewBox="0 0 16 12"><path d="M8 2.400a9 9 0 0 1 6.200 2.500l1.100-1.200A10.600 10.600 0 0 0 8 .8 10.600 10.600 0 0 0 .7 3.700l1.100 1.200A9 9 0 0 1 8 2.400Zm0 3.300a5.800 5.800 0 0 1 3.900 1.500l1.100-1.200A7.400 7.400 0 0 0 8 4.100 7.400 7.400 0 0 0 3 6l1.100 1.200A5.800 5.800 0 0 1 8 5.700Zm0 3.200c.7 0 1.300.2 1.700.6L8 11.300 6.300 9.500c.4-.4 1-.6 1.700-.6Z"/></svg>
              <svg viewBox="0 0 27 12"><rect x=".6" y=".6" width="22.800" height="10.800" rx="3.300" fill="none" stroke="currentColor" strokeOpacity=".4"/><rect x="2.200" y="2.200" width="19.600" height="7.600" rx="1.900"/><path d="M25 4.100v3.800c.8-.3 1.300-1.100 1.300-1.900S25.800 4.400 25 4.100Z" fillOpacity=".45"/></svg>
            </span>
          </div>
          <span className="pf-island" aria-hidden="true" />
          {children ? <div className="pf-body">{children}</div> : <img className="pf-img" src={src} alt={alt} width={width} height={height} decoding="async" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />}
        </div>
      </div>
    </div>
  )
}
