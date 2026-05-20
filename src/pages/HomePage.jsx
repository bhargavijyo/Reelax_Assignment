import Hero from '../components/Hero/Hero';
import CategoryFilter from '../components/CategoryFilter/CategoryFilter';
import MovieRow from '../components/MovieRow/MovieRow';
import Footer from '../components/Footer/Footer';
import {
  FEATURED_MOVIE,
  TRENDING_MOVIES,
  ACTION_MOVIES,
  POPULAR_SHOWS,
  NEW_RELEASES,
} from '../data/movies';
import './HomePage.css';

export default function HomePage() {
  return (
    <main className="page home-page" id="home-page">
      {/* Hero Banner */}
      <Hero movie={FEATURED_MOVIE} />

      {/* Category Filter */}
      <CategoryFilter />

      {/* Content Rows */}
      <div className="home-page__rows">
        <MovieRow title="Trending Now" movies={TRENDING_MOVIES} />
        <MovieRow title="Action & Thriller" movies={ACTION_MOVIES} />
        <MovieRow title="Popular TV Shows" movies={POPULAR_SHOWS} isWide />
        <MovieRow title="New Releases" movies={NEW_RELEASES} showNew />
      </div>

      {/* Continue Watching Banner */}
      <ContinueWatching />

      <Footer />
    </main>
  );
}

function ContinueWatching() {
  const items = [
    { id: 101, title: 'Oppenheimer', progress: 65, poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', duration: '3h 0m' },
    { id: 102, title: 'The Last of Us', progress: 40, poster: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg', duration: 'S1 E3' },
    { id: 103, title: 'John Wick 4', progress: 82, poster: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg', duration: '2h 49m' },
  ];

  return (
    <section className="continue-watching" aria-label="Continue watching">
      <div className="container">
        <div className="continue-watching__header">
          <div className="continue-watching__title-wrap">
            <div className="continue-watching__bar" />
            <h2 className="continue-watching__title">Continue Watching</h2>
          </div>
        </div>
        <div className="continue-watching__grid">
          {items.map((item) => (
            <div key={item.id} className="continue-card" id={`continue-card-${item.id}`}>
              <div className="continue-card__img-wrap">
                <img src={item.poster} alt={item.title} className="continue-card__img" loading="lazy"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&q=70'; }} />
                <div className="continue-card__overlay">
                  <button className="continue-card__play" id={`continue-play-${item.id}`} aria-label={`Resume ${item.title}`}>
                    <svg width="14" height="16" viewBox="0 0 12 14" fill="white"><path d="M1 1l10 6L1 13V1z"/></svg>
                  </button>
                </div>
              </div>
              <div className="continue-card__info">
                <p className="continue-card__title">{item.title}</p>
                <p className="continue-card__duration">{item.duration}</p>
                <div className="continue-card__progress-wrap">
                  <div className="continue-card__progress-bar">
                    <div className="continue-card__progress-fill" style={{ width: `${item.progress}%` }} />
                  </div>
                  <span className="continue-card__pct">{item.progress}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
