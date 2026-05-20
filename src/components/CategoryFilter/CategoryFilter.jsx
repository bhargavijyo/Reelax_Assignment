import { useState } from 'react';
import './CategoryFilter.css';

const CATEGORIES = ['All', 'Action', 'Comedy', 'Drama', 'Horror', 'Romance', 'Sci-Fi', 'Thriller', 'Animation', 'Documentary'];

export default function CategoryFilter({ onSelect }) {
  const [active, setActive] = useState('All');

  const handleSelect = (cat) => {
    setActive(cat);
    if (onSelect) onSelect(cat);
  };

  return (
    <div className="category-filter" role="tablist" aria-label="Filter by category">
      <div className="container">
        <div className="category-filter__track">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              id={`cat-${cat.toLowerCase()}`}
              className={`category-filter__btn ${active === cat ? 'category-filter__btn--active' : ''}`}
              aria-selected={active === cat}
              onClick={() => handleSelect(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
