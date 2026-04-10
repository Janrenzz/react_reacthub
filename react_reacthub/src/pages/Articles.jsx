import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import ArticleCard from '../components/ArticleCard';
import TopicPill from '../components/TopicPill';
import reactBlogs from '../data/reactBlogs.json';

function Articles() {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = [...new Set(reactBlogs.map((article) => article.category))];
    return ['All', ...unique];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { All: reactBlogs.length };
    reactBlogs.forEach((article) => {
      counts[article.category] = (counts[article.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredArticles = useMemo(() => {
    const term = query.trim().toLowerCase();

    return reactBlogs.filter((article) => {
      const matchesQuery =
        !term ||
        article.title.toLowerCase().includes(term) ||
        article.author.toLowerCase().includes(term) ||
        article.tags.some((tag) => tag.toLowerCase().includes(term));

      const matchesCategory =
        activeCategory === 'All' || article.category === activeCategory;

      return matchesQuery && matchesCategory;
    });
  }, [query, activeCategory]);

  const clearAll = () => {
    setQuery('');
    setActiveCategory('All');
  };

  const leftColumn = [filteredArticles[0], filteredArticles[1], filteredArticles[2]].filter(Boolean);
  const middleColumn = [filteredArticles[3], filteredArticles[4]].filter(Boolean);
  const rightColumn = [filteredArticles[5], filteredArticles[6], filteredArticles[7]].filter(Boolean);

  return (
    <div>
      <div className="page-header">
        <h1>
          Articles <span className="page-title-accent">.</span>
        </h1>
        <span className="page-badge">v18.3.0</span>
      </div>

      <h2 className="articles-page-title">All Articles</h2>

      <div className="articles-toolbar">
        <div className="articles-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search articles, authors, or tags..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="articles-search__clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <button
          type="button"
          className={`filter-button ${showFilters ? 'filter-button--active' : ''}`}
          onClick={() => setShowFilters((prev) => !prev)}
        >
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </button>
      </div>

      {showFilters && (
        <div className="filter-panel">
          <h3>FILTER BY TOPIC</h3>
          <div className="filter-pills">
            {categories.map((category) => (
              <TopicPill
                key={category}
                label={category}
                count={categoryCounts[category] || 0}
                active={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              />
            ))}
          </div>
        </div>
      )}

      <p className="results-label">
        Showing <strong>{filteredArticles.length}</strong> of {reactBlogs.length} articles
      </p>

      {filteredArticles.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__inner">
            <div className="empty-state__icon">⌕</div>
            <h3>No articles found</h3>
            <p>Try adjusting your search or filters</p>
            <button type="button" className="clear-button" onClick={clearAll}>
              Clear all filters
            </button>
          </div>
        </div>
      ) : (
        <div className="articles-grid-3">
          <div className="articles-column">
            {leftColumn[0] && <ArticleCard article={leftColumn[0]} featured />}
            {leftColumn[1] && <ArticleCard article={leftColumn[1]} compact />}
            {leftColumn[2] && <ArticleCard article={leftColumn[2]} compact />}
          </div>

          <div className="articles-column">
            {middleColumn[0] && <ArticleCard article={middleColumn[0]} compact />}
            {middleColumn[1] && <ArticleCard article={middleColumn[1]} featured />}
          </div>

          <div className="articles-column">
            {rightColumn[0] && <ArticleCard article={rightColumn[0]} compact />}
            {rightColumn[1] && <ArticleCard article={rightColumn[1]} compact />}
            {rightColumn[2] && <ArticleCard article={rightColumn[2]} compact />}
          </div>
        </div>
      )}
    </div>
  );
}

export default Articles;