import Icon from './Icon.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">&lt;D<span>/</span>&gt;</span>
          <span className="brand-name">darshan<span>.dev</span></span>
        </a>
        <p>Designed with curiosity. Built with code.</p>
        <a className="footer-github" href="https://github.com/DarshanHNaik" target="_blank" rel="noreferrer" aria-label="Visit Darshan's GitHub profile"><Icon name="github" size={18} /></a>
        <span className="footer-copyright">© {new Date().getFullYear()} Darshan H Naik</span>
      </div>
    </footer>
  )
}
