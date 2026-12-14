import type { CSSProperties } from 'react';
import type { Project } from '@/data/site';

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="glass pj">
      <div className="pt">
        {p.image ? <img src={p.image} alt={`${p.name} screenshot`} /> : <div className="fr" style={{ '--a': p.from, '--b': p.to } as CSSProperties} />}
      </div>
      <div className="pb"><small>{p.category}</small><h3>{p.name}</h3><p>{p.description}</p>
      {/* <a className="btn" href={p.url}>View Project</a> */}
      </div>
    </article>
  );
}
