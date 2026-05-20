import { useRef, useState } from 'react';
import MovieCard from '../MovieCard/MovieCard';
import './MovieRow.css';

export default function MovieRow({ title, movies = [], isWide = false, showNew = false }) {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const SCROLL_AMOUNT = 600;

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * SCROLL_AMOUNT, behavior: 'smooth' });
    setTimeout(updateScrollState, 400);
  };

  return (
    <section className="movie-row" aria-label={title}>
      <div className="container">
        <div className="movie-row__header">
          <div className="movie-row__title-wrap">
            <div className="movie-row__accent-bar" />
            <h2 className="movie-row__title">
              {title}
              <span className="movie-row__count"> ({movies.length})</span>
            </h2>
          </div>
          <button
            className="movie-row__view-all"
            id={`view-all-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            View All
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>

        <div className="movie-row__scroll-wrap">
          {/* Left Arrow */}
          <button
            className="movie-row__arrow movie-row__arrow--left"
            id={`arrow-left-${title.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={() => scroll(-1)}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>

          {/* Cards Track */}
          <div
            className="movie-row__track"
            ref={trackRef}
            onScroll={updateScrollState}
          >
            {movies.map((movie, idx) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isWide={isWide}
                isNew={showNew && idx < 2}
              />
            ))}
          </div>

          {/* Right fade */}
          <div className="movie-row__fade-right" />

          {/* Right Arrow */}
          <button
            className="movie-row__arrow movie-row__arrow--right"
            id={`arrow-right-${title.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={() => scroll(1)}
            disabled={!canScrollRight}
            aria-label="Scroll right"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
