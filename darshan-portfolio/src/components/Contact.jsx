import Icon from './Icon.jsx'

export default function Contact() {
  return (
    <section className="section section-contact" id="contact">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow"><span className="eyebrow-line" /> GET IN TOUCH <span className="eyebrow-line" /></p>
          <h2>Have an idea? <span className="gradient-text">Let&apos;s talk.</span></h2>
          <p className="section-subtitle">I&apos;m always glad to connect, learn and collaborate.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info" data-reveal>
            <div className="contact-info-card glass-card">
              <span className="contact-symbol"><Icon name="mail" size={22} /></span>
              <div><span className="fact-label">EMAIL</span><strong>Email address not listed</strong><small>Add your preferred contact email here.</small></div>
            </div>
            <a className="contact-info-card glass-card contact-github" href="https://github.com/DarshanHNaik" target="_blank" rel="noreferrer">
              <span className="contact-symbol contact-symbol-github"><Icon name="github" size={22} /></span>
              <div><span className="fact-label">GITHUB</span><strong>DarshanHNaik</strong><small>Explore my work and repositories.</small></div>
              <Icon name="arrow" size={17} className="contact-external" />
            </a>
            <div className="contact-note"><span className="note-pulse" /> Currently open to learning opportunities and collaboration.</div>
          </div>
          <form className="contact-form glass-card" data-reveal onSubmit={(event) => event.preventDefault()}>
            <div className="form-row">
              <label>Your name<input type="text" name="name" placeholder="How should I address you?" autoComplete="name" /></label>
              <label>Your email<input type="email" name="email" placeholder="you@example.com" autoComplete="email" /></label>
            </div>
            <label>What&apos;s on your mind?<textarea name="message" rows="4" placeholder="A project, an opportunity, or just a hello..." /></label>
            <p className="form-disclaimer">This form is a visual preview and isn&apos;t connected to a messaging service yet.</p>
            <button type="button" className="button button-primary form-button" disabled>Message form not connected <Icon name="arrowRight" size={17} /></button>
          </form>
        </div>
      </div>
    </section>
  )
}
