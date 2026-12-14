import { PROJECTS } from '@/data/site';
import ProjectCard from './ProjectCard';

export default function Work() {
  return (
    <section id="work" className="pr"><div className="wrap">
      <div className="hd"><h2>Ideas Into Digital Experiences</h2></div>
      <div className="pg">{PROJECTS.map((p) => <ProjectCard key={p.name} p={p} />)}</div>
      <p className="note">Add a project in <code>data/site.ts</code> (PROJECTS). Cards shown are sample concepts, not client work.</p>
    </div></section>
  );
}
