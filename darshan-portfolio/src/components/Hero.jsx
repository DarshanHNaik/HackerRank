import Icon from './Icon.jsx'

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="availability"><span /> Open to learning &amp; opportunities</div>
          <p className="eyebrow hero-eyebrow">HELLO, WORLD <span className="eyebrow-line" /></p>
          <h1>Hi, I&apos;m <span className="gradient-text">Darshan H Naik</span></h1>
          <h2>Aspiring <span className="gradient-text">Full-Stack Developer</span></h2>
          <p className="hero-intro">
            I&apos;m a Computer Science student passionate about programming, web development and building real-world applications.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my projects <Icon name="arrowRight" size={18} /></a>
            <a className="button button-ghost" href="https://github.com/DarshanHNaik" target="_blank" rel="noreferrer">
              <Icon name="github" size={18} /> View GitHub
            </a>
          </div>
          <div className="hero-meta">
            <span><i className="meta-dot" /> B.Tech · Computer Science &amp; Engineering</span>
            <span className="meta-separator" />
            <span>3rd Semester</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative code editor illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="floating-chip chip-react"><span>⚛</span> React</div>
          <div className="floating-chip chip-js"><span>JS</span> JavaScript</div>
          <div className="floating-chip chip-sql"><span>⌘</span> Supabase</div>
          <div className="code-window">
            <div className="window-top">
              <div className="window-dots"><i /><i /><i /></div>
              <span>developer.js</span>
              <span className="window-menu">•••</span>
            </div>
            <div className="code-content">
              <div className="code-line"><span className="line-no">01</span><span><b className="code-purple">const</b> <b className="code-blue">developer</b> <b className="code-white">=</b> <b className="code-pink">{'{'}</b></span></div>
              <div className="code-line"><span className="line-no">02</span><span className="indent"><b className="code-cyan">name</b><b className="code-white">:</b> <b className="code-green">&apos;Darshan H Naik&apos;</b><b className="code-white">,</b></span></div>
              <div className="code-line"><span className="line-no">03</span><span className="indent"><b className="code-cyan">role</b><b className="code-white">:</b> <b className="code-green">&apos;Full-Stack Developer&apos;</b><b className="code-white">,</b></span></div>
              <div className="code-line"><span className="line-no">04</span><span className="indent"><b className="code-cyan">learning</b><b className="code-white">:</b> <b className="code-pink">[</b><b className="code-green">&apos;React&apos;</b><b className="code-white">, </b><b className="code-green">&apos;Web&apos;</b><b className="code-pink">]</b><b className="code-white">,</b></span></div>
              <div className="code-line"><span className="line-no">05</span><span className="indent"><b className="code-cyan">building</b><b className="code-white">:</b> <b className="code-green">&apos;real-world ideas&apos;</b></span></div>
              <div className="code-line"><span className="line-no">06</span><span><b className="code-pink">{'}'}</b><b className="code-white">;</b></span></div>
              <div className="code-line code-run"><span className="line-no">07</span><span><b className="code-purple">while</b> <b className="code-pink">(</b><b className="code-blue">curious</b><b className="code-pink">)</b> <b className="code-white">{'{'}</b></span></div>
              <div className="code-line"><span className="line-no">08</span><span className="indent"><b className="code-blue">learn</b><b className="code-white">(); </b><b className="code-blue">build</b><b className="code-white">();</b></span></div>
              <div className="code-line"><span className="line-no">09</span><span><b className="code-white">{'}'}</b><span className="cursor" /></span></div>
            </div>
            <div className="window-status"><span>◉&nbsp; Ready to build</span><span>JavaScript&nbsp; · &nbsp;UTF-8</span></div>
          </div>
          <div className="art-spark art-spark-one"><Icon name="spark" size={20} /></div>
          <div className="art-spark art-spark-two">✳</div>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>
  )
}
