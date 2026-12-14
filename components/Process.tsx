import { STEPS } from '@/data/site';
import Reveal from './Reveal';

export default function Process() {
  return (
    <section id="process">
      <Reveal className="wrap">
        <div className="hd"><h2>How We Work</h2></div>
        <div className="tl">
          {STEPS.map((s, i) => (
            <div className="st" key={s.title}><div className="n">0{i + 1}</div><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
