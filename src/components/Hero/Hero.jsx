import { useState } from 'react';
import './Hero.css';

export default function Hero({ movie }) {
  const [imgError, setImgError] = useState(false);

  const fallbackBg = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&q=80';
  const fallbackPoster = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&q=80';

  return (
    <section className="hero" id="hero-section" aria-label="Featured movie">
      {/* Backdrop */}
      <div className="hero__backdrop">
        <img
          className="hero__backdrop-img"
          src={imgError ? fallbackBg : movie.backdrop}
          alt={movie.title}
          onError={() => setImgError(true)}
        />
        <div className="hero__overlay" />
        <div className="hero__overlay-bottom" />
      </div>

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div className="hero__content animate-fade-in">
          {/* Meta */}
          <div className="hero__meta">
            <span className="hero__label">
              <span className="hero__label-dot" />
              Now Streaming
            </span>
            <span className="hero__dot-sep" />
            <span className="hero__year">{movie.year}</span>
            <span className="hero__dot-sep" />
            <span className="hero__duration">{movie.duration}</span>
            <span className="hero__dot-sep" />
            <span className="hero__cert">{movie.rating}</span>
          </div>

          {/* Title */}
          <h1 className="hero__title">{movie.title}</h1>
          <p className="hero__subtitle">{movie.subtitle}</p>

          {/* Genres */}
          <div className="hero__genres">
            {movie.genre.map((g) => (
              <span key={g} className="badge badge--genre">{g}</span>
            ))}
          </div>

          {/* IMDb Rating */}
          <div className="hero__rating">
            <span className="hero__rating-star">★</span>
            <span className="hero__rating-score">{movie.imdb}</span>
            <span className="hero__rating-label">/ 10 &nbsp;•&nbsp; IMDb</span>
          </div>

          {/* Description */}
          <p className="hero__desc">{movie.description}</p>

          {/* CTA */}
          <div className="hero__actions">
            <button id="hero-play-btn" className="btn-play">
              <span className="btn-play__icon">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="white">
                  <path d="M1 1l10 6L1 13V1z"/>
                </svg>
              </span>
              Play Now
            </button>
            <button id="hero-info-btn" className="btn-info">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              More Info
            </button>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero__scroll-arrow">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
