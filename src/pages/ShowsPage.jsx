import MovieRow from '../components/MovieRow/MovieRow';
import CategoryFilter from '../components/CategoryFilter/CategoryFilter';
import Footer from '../components/Footer/Footer';
import { POPULAR_SHOWS } from '../data/movies';
import './SubPage.css';

export default function ShowsPage() {
  return (
    <main className="page sub-page" id="shows-page">
      <div className="sub-page__hero">
        <div className="container">
          <h1 className="sub-page__title">TV Shows</h1>
          <p className="sub-page__desc">Binge-watch the best series, drama, and documentaries</p>
        </div>
      </div>
      <CategoryFilter />
      <MovieRow title="Popular Shows" movies={POPULAR_SHOWS} isWide />
      <MovieRow title="Top Rated Series" movies={[...POPULAR_SHOWS].reverse()} isWide />
      <Footer />
    </main>
  );
}
