import { useEffect, useState } from 'react'
import { me } from './data/portfolio'
import { Link } from './components/ui'
import Hero from './sections/Hero'
import Content from './sections/Content'
const nav = ['about', 'stack', 'experience', 'achievements', 'projects', 'contact']
export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55%' })
    const show = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.05 })
    document.querySelectorAll('.section').forEach(s => { spy.observe(s); show.observe(s) })
    return () => { spy.disconnect(); show.disconnect() }
  }, [])
  return <div id="top">
    <header><a href="#top" className="brand">sumancodex:~$</a>
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav className={open ? 'open' : ''}>{nav.map(n => <a key={n} href={`#${n}`} className={active === n ? 'on' : ''} onClick={() => setOpen(false)}>{n[0].toUpperCase() + n.slice(1)}</a>)}<Link url={me.github}>GitHub</Link></nav>
    </header>
    <main><Hero /><Content /></main>
    <footer><span>© {new Date().getFullYear()} {me.name}</span><span>JGEC / Information Technology</span><span>$ exit 0</span><a href="#top">↑ Back to top</a></footer>
  </div>
}
