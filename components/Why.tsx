import { BENEFITS } from '@/data/site';
import Reveal from './Reveal';

export default function Why() {
  return (
    <section className="why" id="why">
      <Reveal className="wrap wg">
        <div><h2>Technology That Moves Your Business Forward.</h2><p className="mu" style={{ marginTop: 16 }}>Five things you can expect from every project.</p></div>
        <ul className="ck">
          {BENEFITS.map((t) => (
            <li key={t} className="glass">
              <svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="14" /><path d="M9 15.5l4 4 8-9" /></svg>{t}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
