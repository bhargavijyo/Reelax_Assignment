import { useState } from 'react';
import './MovieCard.css';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&q=70';

export default function MovieCard({ movie, isWide = false, isNew = false }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`movie-card ${isWide ? 'movie-card--wide' : ''}`}
      id={`movie-card-${movie.id}`}
      aria-label={movie.title}
    >
      <div className="movie-card__poster-wrap">
        <img
          className="movie-card__poster"
          src={imgError ? FALLBACK_IMG : movie.poster}
          alt={movie.title}
          loading="lazy"
          onError={() => setImgError(true)}
        />

        {/* Rating badge */}
        <div className="movie-card__rating-badge">
          <span className="movie-card__rating-star">★</span>
          <span>{movie.imdb}</span>
        </div>

        {/* New badge */}
        {isNew && <div className="movie-card__new-badge">New</div>}

        {/* Hover overlay */}
        <div className="movie-card__overlay">
          <button
            className="movie-card__play-btn"
            id={`play-btn-${movie.id}`}
            aria-label={`Play ${movie.title}`}
          >
            <svg width="14" height="16" viewBox="0 0 12 14" fill="white">
              <path d="M1 1l10 6L1 13V1z"/>
            </svg>
          </button>

          <div className="movie-card__overlay-genres">
            {(movie.genre || []).slice(0, 2).map((g) => (
              <span key={g} className="movie-card__overlay-genre">{g}</span>
            ))}
          </div>

          <div className="movie-card__overlay-actions">
            <button
              className={`movie-card__action-btn ${wishlisted ? 'movie-card__action-btn--active' : ''}`}
              id={`wishlist-btn-${movie.id}`}
              aria-label={wishlisted ? 'Remove from watchlist' : 'Add to watchlist'}
              onClick={(e) => { e.stopPropagation(); setWishlisted(!wishlisted); }}
            >
              {wishlisted ? '♥' : '♡'}
            </button>
            <button
              className="movie-card__action-btn"
              id={`info-btn-${movie.id}`}
              aria-label={`More info about ${movie.title}`}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="movie-card__info">
        <p className="movie-card__title" title={movie.title}>{movie.title}</p>
        <div className="movie-card__meta">
          <span>{movie.year}</span>
          {movie.duration && (
            <>
              <span className="movie-card__meta-dot" />
              <span>{movie.duration}</span>
            </>
          )}
          {movie.seasons && (
            <>
              <span className="movie-card__meta-dot" />
              <span>{movie.seasons}S</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
