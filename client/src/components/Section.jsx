export default function Section({ id, title, kicker, children }) {
  return (
    <section id={id} className="section wrap">
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        {kicker && <span className="kicker">{kicker}</span>}
      </div>
      {children}
    </section>
  );
}
