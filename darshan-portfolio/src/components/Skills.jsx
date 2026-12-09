import Icon from './Icon.jsx'

const groups = [
  { title: 'Programming', icon: 'terminal', color: 'purple', skills: ['C', 'C++', 'Java', 'JavaScript'] },
  { title: 'Frontend', icon: 'code', color: 'cyan', skills: ['HTML', 'CSS', 'React.js'] },
  { title: 'Backend & Database', icon: 'layers', color: 'pink', skills: ['Supabase', 'SQL'] },
  { title: 'Tools & Workflow', icon: 'spark', color: 'blue', skills: ['VS Code', 'Git', 'GitHub', 'Vite'] },
]

export default function Skills() {
  return (
    <section className="section section-skills" id="skills">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow"><span className="eyebrow-line" /> MY TOOLKIT <span className="eyebrow-line" /></p>
          <h2>Skills I&apos;m <span className="gradient-text">growing with</span></h2>
          <p className="section-subtitle">A practical toolkit built through coursework, curiosity and hands-on projects.</p>
        </div>
        <div className="skills-grid">
          {groups.map((group, index) => (
            <article className="skill-card glass-card" data-reveal key={group.title} style={{ '--delay': `${index * 90}ms` }}>
              <div className={`skill-icon ${group.color}`}><Icon name={group.icon} size={21} /></div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
              </div>
              <div className="skill-card-accent" />
            </article>
          ))}
        </div>
        <p className="skills-note" data-reveal><span /> A growing toolkit — not a list of ratings.</p>
      </div>
    </section>
  )
}
