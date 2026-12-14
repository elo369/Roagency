import type { CSSProperties } from 'react';
import { SERVICES } from '@/data/site';
import ServiceLink from './ServiceLink';

export default function Services() {
  return (
    <section id="services"><div className="wrap">
      <div className="hd"><h2>What We Build</h2><p>Digital solutions designed to move your business forward.</p></div>
      <div className="bento">
        {SERVICES.map((s) => (
          <article key={s.title} className="glass sv" style={{ '--c': s.color } as CSSProperties}>
            <div className="ic"><svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: s.icon }} /></div>
            <h3>{s.title}</h3>
            <p className="mu" style={{ margin: '0 0 12px', fontSize: 15, position: 'relative', zIndex: 1 }}>{s.desc}</p>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <ServiceLink name={s.title} />
          </article>
        ))}
      </div>
    </div></section>
  );
}
