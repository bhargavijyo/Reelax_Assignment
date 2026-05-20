import Footer from '../components/Footer/Footer';
import './SubPage.css';
import './WatchlistPage.css';

export default function WatchlistPage() {
  return (
    <main className="page sub-page" id="watchlist-page">
      <div className="sub-page__hero">
        <div className="container">
          <h1 className="sub-page__title">My List</h1>
          <p className="sub-page__desc">Your saved movies and shows, all in one place</p>
        </div>
      </div>
      <div className="container watchlist-empty">
        <div className="watchlist-empty__icon">♡</div>
        <h2 className="watchlist-empty__heading">Your list is empty</h2>
        <p className="watchlist-empty__text">Start adding movies and shows you want to watch later</p>
        <a href="/" className="watchlist-empty__cta">Browse Content</a>
      </div>
      <Footer />
    </main>
  );
}
