import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Movies', path: '/movies' },
  { label: 'TV Shows', path: '/shows' },
  { label: 'My List', path: '/watchlist' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container">
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" id="nav-logo">
            <div className="navbar__logo-icon">R</div>
            <span className="navbar__logo-text">Reelax</span>
          </Link>

          {/* Nav links */}
          <nav className="navbar__nav" role="navigation" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                id={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
                className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="navbar__right">
            {/* Search */}
            {searchOpen ? (
              <div className="navbar__search-bar" role="search">
                <svg className="navbar__search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input
                  id="search-input"
                  autoFocus
                  className="navbar__search-input"
                  type="text"
                  placeholder="Search movies, shows..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                />
                <button
                  id="search-close-btn"
                  aria-label="Close search"
                  onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                  style={{ background:'none', color:'var(--text-muted)', fontSize:'18px', lineHeight:1 }}
                >×</button>
              </div>
            ) : (
              <button
                id="search-toggle-btn"
                className="navbar__search-btn"
                aria-label="Open search"
                onClick={() => setSearchOpen(true)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </button>
            )}

            {/* Notifications */}
            <button id="notif-btn" className="navbar__notif-btn" aria-label="Notifications">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span className="navbar__notif-dot" />
            </button>

            {/* Avatar */}
            <div id="user-avatar" className="navbar__avatar" role="button" tabIndex={0} aria-label="User profile">
              B
            </div>

            {/* Hamburger */}
            <button id="hamburger-btn" className="navbar__hamburger" aria-label="Toggle menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
