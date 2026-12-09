import Icon from './Icon.jsx'

const projects = [
  {
    number: '01',
    title: 'Sports Club Management Platform',
    description: 'A web application designed to manage sports club activities, training schedules, events, members and announcements.',
    technologies: ['React.js', 'Vite', 'Supabase'],
    accent: 'violet',
    icon: 'layers',
    visual: 'sports',
  },
  {
    number: '02',
    title: 'IPL Ticket Booking System',
    description: 'A React-based application where users can explore cricket matches, book tickets and view booking history.',
    technologies: ['React.js', 'Supabase'],
    accent: 'orange',
    icon: 'spark',
    visual: 'cricket',
  },
  {
    number: '03',
    title: 'CollegeFinder',
    description: 'A college-related web application involving registration, login, email OTP verification and role-based access.',
    technologies: ['React.js', 'JavaScript', 'Supabase'],
    accent: 'blue',
    icon: 'code',
    visual: 'finder',
  },
  {
    number: '04',
    title: 'Line Editor',
    description: 'A C programming project focused on text editing using linked-list concepts.',
    technologies: ['C', 'Linked Lists'],
    accent: 'green',
    icon: 'terminal',
    visual: 'editor',
  },
]

function ProjectVisual({ type, icon }) {
  return (
    <div className={`project-visual visual-${type}`}>
      <div className="visual-orb" />
      {type === 'sports' && <div className="sports-mark"><span>SC</span><small>CLUB</small></div>}
      {type === 'cricket' && <div className="cricket-mark"><span>IPL</span><i /></div>}
      {type === 'finder' && <div className="finder-mark"><span className="finder-pin">⌖</span><span>Find your<br />next campus</span></div>}
      {type === 'editor' && <div className="editor-mark"><span>01</span><span>→</span><span>02</span><span>→</span><span>03</span></div>}
      <span className="visual-icon"><Icon name={icon} size={19} /></span>
      <span className="visual-grid" />
    </div>
  )
}

export default function Projects() {
  return (
    <section className="section section-projects" id="projects">
      <div className="container">
        <div className="section-heading projects-heading" data-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK</p>
            <h2>Ideas made <span className="gradient-text">practical.</span></h2>
          </div>
          <p className="section-subtitle">A few projects where I turn what I&apos;m learning into something useful.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className={`project-card project-${project.accent}`} data-reveal key={project.number} style={{ '--delay': `${(index % 2) * 100}ms` }}>
              <ProjectVisual type={project.visual} icon={project.icon} />
              <div className="project-content">
                <div className="project-topline"><span>PROJECT {project.number}</span><span className="project-status"><i /> Personal project</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-bottom">
                  <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  <span className="project-open" aria-label="Project details"><Icon name="arrow" size={17} /></span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="project-footnote" data-reveal>More experiments and learning projects take shape as I grow.</p>
      </div>
    </section>
  )
}
