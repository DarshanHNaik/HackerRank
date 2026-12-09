import Icon from './Icon.jsx'

export default function Goals() {
  return (
    <section className="section section-goals" id="goals">
      <div className="container">
        <div className="goal-panel" data-reveal>
          <div className="goal-glow" />
          <div className="goal-content">
            <p className="eyebrow"><span className="eyebrow-line" /> WHERE I&apos;M HEADED</p>
            <h2>Building toward<br /><span className="gradient-text">what&apos;s next.</span></h2>
            <p>My goal is to become a skilled full-stack developer capable of designing and developing complete real-world applications. I aim to strengthen my programming fundamentals, improve my development skills, contribute to collaborative projects and continuously explore emerging technologies.</p>
            <a className="text-link" href="#contact">Let&apos;s connect <Icon name="arrowRight" size={17} /></a>
          </div>
          <div className="goal-visual" aria-hidden="true">
            <div className="goal-circle goal-circle-outer" />
            <div className="goal-circle goal-circle-middle" />
            <div className="goal-circle goal-circle-inner"><Icon name="code" size={34} /></div>
            <span className="goal-star goal-star-one">✳</span>
            <span className="goal-star goal-star-two">✦</span>
            <span className="goal-orbit-label">IDEA → IMPACT</span>
          </div>
        </div>
      </div>
    </section>
  )
}
