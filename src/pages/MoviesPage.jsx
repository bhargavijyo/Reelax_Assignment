import MovieRow from '../components/MovieRow/MovieRow';
import CategoryFilter from '../components/CategoryFilter/CategoryFilter';
import Footer from '../components/Footer/Footer';
import { TRENDING_MOVIES, ACTION_MOVIES, NEW_RELEASES } from '../data/movies';
import './SubPage.css';

export default function MoviesPage() {
  return (
    <main className="page sub-page" id="movies-page">
      <div className="sub-page__hero">
        <div className="container">
          <h1 className="sub-page__title">Movies</h1>
          <p className="sub-page__desc">Explore thousands of movies across every genre</p>
        </div>
      </div>
      <CategoryFilter />
      <MovieRow title="Trending Movies" movies={TRENDING_MOVIES} />
      <MovieRow title="Action & Thriller" movies={ACTION_MOVIES} />
      <MovieRow title="New Releases" movies={NEW_RELEASES} showNew />
      <Footer />
    </main>
  );
}
