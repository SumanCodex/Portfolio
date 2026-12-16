import * as d from '../data/portfolio'
import { Link, Section } from '../components/ui'
export default function Content() {
  return <>
    <Section id="about" n={1} title="A student behind the terminal.">{d.about.map(t => <p className="lead" key={t}>{t}</p>)}</Section>
    <Section id="stack" n={2} title="What I work with."><div className="grid">{d.skills.map(s => <article key={s.group}><h4>{s.group}</h4><p className="mono">{s.items.join(' · ')}</p></article>)}</div></Section>
    <Section id="experience" n={3} title="Where I’m learning now.">{d.experience.map(e => <div className="time" key={e.company}><p className="mono">{e.period}<br /><b>● {e.status}</b></p><div><h3 id="company-name">{e.company}</h3><p>{e.role}</p><p className="muted">{e.text}</p></div></div>)}</Section>
    <Section id="achievements" n={4} title="Milestones so far."><div className="grid">{d.achievements.map(a => <article key={a.title} className={a.featured ? 'featured' : ''}><h3>{a.title}</h3><p className="muted">{a.where}</p></article>)}</div></Section>
    <Section id="profiles" n={5} title="Where I Code & Learn.">
      <div className="grid three">{d.primary.map(p => <article key={p.name}><h3>{p.name}</h3><p className="muted">{p.text}</p><Link url={p.url}>Profile</Link></article>)}</div>
      <ul className="tags">{d.others.map(p => <li key={p.name}>{p.url ? <Link url={p.url}>{p.name}</Link> : p.name}</li>)}</ul>
    </Section>
    <Section id="projects" n={6} title="Projects.">{d.projects.length
      ? <div className="grid">{d.projects.map(p => <article key={p.name}><h3>{p.name}</h3><p>{p.text}</p><p className="mono">{p.stack}</p><Link url={p.url}>View</Link></article>)}</div>
      : <div className="term"><div className="bar">● ● ● <span>~/projects</span></div><p>$ ls</p><h3>No public projects yet.</h3><p className="muted">I’m currently strengthening my foundations in programming, problem solving, and software development. Meaningful projects will appear here as I build them.</p><Link url={d.me.github}>GitHub</Link></div>}</Section>
    <Section id="certifications" n={7} title="Certifications."><div className="grid">{d.certificates.map(c => <article key={c.name}><h3>{c.name}</h3><p className="muted">{c.issuer} / {c.category}</p><Link url={c.url}>Certificate</Link></article>)}</div></Section>
    <Section id="contact" n={8} title="Have something interesting to discuss?">
      <p className="row"><Link className="btn solid" url={d.me.linkedin}>LinkedIn</Link><Link className="btn" url={d.me.github}>GitHub</Link><Link className="btn" url={d.me.email && `mailto:${d.me.email}`}>Email me</Link></p>
      <p className="mono muted">$ echo "Always open to learning something new."</p>
    </Section>
  </>
}
