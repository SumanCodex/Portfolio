import { me } from '../data/portfolio'
import { Link } from '../components/ui'
const lines = [['whoami', 'Information Technology Undergraduate.'], ['current_focus', 'C++ / DSA / Competitive Programming.'], ['status', 'Learning. Practising. Exploring.']]
const stats = [[me.CodeforcesMax, 'Codeforces Max Rating'], ['100+', 'DSA Questions Solved'], ['04', 'Programming Languages'], ['∞', 'Curiosity, Always On']]
export default function Hero() {
  return <>
    <div className="hero">
      <div>
        <p className="label">FIRST-YEAR IT UNDERGRADUATE / JGEC / 2026</p>
        <h1>Suman <em>Bhattacharya</em></h1>
        <p className="row"><a className="btn solid" href="#achievements">See my achievements ↓</a><a className="btn" href="#contact">Start a conversation ↗</a></p>
        <p className="label muted">WEST BENGAL, IN / UTC+5:30</p>
      </div>
      <div className="term">
        <div className="bar">● ● ● <span>sumancodex: ~/portfolio</span></div>
        <pre className="art" aria-hidden="true">{'┌─────────────┐\n│  >_  S . B  │\n└─────────────┘\n01010011 01000010'}</pre>
        {lines.map(([c, o]) => <div key={c}><p>sumancodex:~$ <b>{c}</b></p><p className="muted">&gt; {o}</p></div>)}
        <p>sumancodex:~$ <i className="cursor" /></p>
        <Link url={me.github}>github.com/SumanCodex</Link>
      </div>
    </div>
    <div className="stats">{stats.map(([v, l]) => <div key={l}><strong>{v}</strong><span>{l}</span></div>)}</div>
    <a className="label scroll" href="#about">SCROLL ↓</a>
  </>
}
