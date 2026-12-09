import Icon from './Icon.jsx'

const links = [
  { title: 'GitHub Profile', description: 'My projects, experiments and code.', href: 'https://github.com/DarshanHNaik', icon: 'github', label: 'PROFILE', color: 'purple' },
  { title: 'Hello World', description: 'My first steps into building with code.', href: 'https://github.com/DarshanHNaik/R25EI010', icon: 'code', label: 'REPOSITORY', color: 'cyan' },
  { title: 'LeetCode Solutions', description: 'Solutions and practice along the way.', href: 'https://github.com/DarshanHNaik/leetcode-solutions', icon: 'terminal', label: 'REPOSITORY', color: 'pink' },
  { title: 'Pair Programming', description: 'A portfolio collaboration project.', href: 'https://github.com/DarshanHNaik/portfolio', icon: 'layers', label: 'COLLABORATION', color: 'blue' },
]

const practice = ['Arrays', 'Strings', 'Basic Algorithms', 'Linked Lists', 'Stacks']

export default function GitHub() {
  return (
    <section className="section section-journey" id="journey">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow"><span className="eyebrow-line" /> THE CODING JOURNEY <span className="eyebrow-line" /></p>
          <h2>Learning in <span className="gradient-text">public.</span></h2>
          <p className="section-subtitle">Every commit, challenge and collaboration is another step forward.</p>
        </div>
        <div className="github-cards">
          {links.map((link, index) => (
            <a className="github-card glass-card" data-reveal key={link.title} href={link.href} target="_blank" rel="noreferrer" style={{ '--delay': `${index * 70}ms` }}>
              <div className={`github-card-icon ${link.color}`}><Icon name={link.icon} size={20} /></div>
              <span className="github-card-label">{link.label}</span>
              <h3>{link.title}</h3>
              <p>{link.description}</p>
              <span className="github-card-link">Explore <Icon name="arrow" size={15} /></span>
            </a>
          ))}
        </div>
        <div className="practice-strip" data-reveal>
          <div className="practice-heading"><Icon name="terminal" size={18} /><span>Currently practicing</span></div>
          <div className="practice-tags">{practice.map((area) => <span key={area}>{area}</span>)}</div>
        </div>
      </div>
    </section>
  )
}
