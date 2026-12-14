const items = ['Intercoms', 'Card readers', 'Gate wiring', 'Paper log books', 'Shouting “who is it?”']

export default function Unbuy() {
  return (
    <section className="unbuy" aria-labelledby="unbuy-h">
      <div className="container">
        <h2 id="unbuy-h">Things you can stop buying.</h2>
        <ul className="rv">
          {items.map((t, i) => <li key={t} style={{ '--d': `${i * 140 + 200}ms` }}><s>{t}</s></li>)}
        </ul>
        <p className="unbuy-end rv">Nokless is software. Your phone is the gate.</p>
      </div>
    </section>
  )
}
