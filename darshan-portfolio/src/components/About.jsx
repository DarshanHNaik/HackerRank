import Icon from './Icon.jsx'

export default function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT ME</p>
          <h2>Curiosity first.<br /><span className="gradient-text">Code follows.</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-copy glass-card" data-reveal>
            <span className="about-quote-mark">“</span>
            <p>
              I am a third-semester Computer Science and Engineering student interested in software development, web technologies and problem-solving. I enjoy learning new technologies and developing practical applications. I continuously improve my technical knowledge through academic activities, coding practice and hands-on projects.
            </p>
            <div className="about-signoff"><span className="signoff-line" /> Always learning, always building</div>
          </div>
          <div className="about-facts" data-reveal>
            <div className="fact-card">
              <span className="fact-icon purple"><Icon name="layers" /></span>
              <div><span className="fact-label">EDUCATION</span><strong>B.Tech</strong><small>Computer Science &amp; Engineering</small></div>
            </div>
            <div className="fact-card">
              <span className="fact-icon cyan"><Icon name="code" /></span>
              <div><span className="fact-label">CURRENTLY</span><strong>3rd Semester</strong><small>Building a strong foundation</small></div>
            </div>
            <div className="fact-card">
              <span className="fact-icon pink"><Icon name="spark" /></span>
              <div><span className="fact-label">FOCUSED ON</span><strong>Full-stack development</strong><small>From ideas to real applications</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
