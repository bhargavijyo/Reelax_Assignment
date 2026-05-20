import './Footer.css';

const FOOTER_LINKS = {
  Company: ['About Us', 'Careers', 'Press', 'Blog'],
  Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'],
  Explore: ['Movies', 'TV Shows', 'New Releases', 'Top Rated'],
  Social: ['Twitter', 'Instagram', 'Facebook', 'YouTube'],
};

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-icon">R</div>
              <span className="footer__logo-text">Reelax</span>
            </div>
            <p className="footer__tagline">
              Stream the best movies and shows in stunning 4K quality. Unlimited entertainment, anytime, anywhere.
            </p>
            <div className="footer__social">
              {['𝕏', 'IG', 'FB', 'YT'].map((icon, i) => (
                <a key={i} href="#" className="footer__social-link" aria-label={icon}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="footer__links">
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category} className="footer__link-group">
                <h3 className="footer__link-title">{category}</h3>
                <ul>
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer__link" id={`footer-${link.toLowerCase().replace(/\s+/g, '-')}`}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copy">© 2024 Reelax. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link">Privacy</a>
            <a href="#" className="footer__bottom-link">Terms</a>
            <a href="#" className="footer__bottom-link">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
