import { FileText, Star, Tag, TrendingUp, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import reactBlogs from '../data/reactBlogs.json';

function Home() {
  const featured = [reactBlogs[0], reactBlogs[2]];
  const recent = reactBlogs.slice(0, 3);
  const spotlight = reactBlogs[3];

  return (
    <div>
      <div className="page-header">
        <h1>
          Dashboard <span className="page-title-accent">.</span>
        </h1>
        <span className="page-badge">v18.3.0</span>
      </div>

      <section className="hero-panel">
        <div className="hero-panel__eyebrow">
          <Zap size={16} />
          <span>New: React 19 Compiler</span>
        </div>

        <h2>Master Modern React</h2>

        <p>
          Deep dives into React internals, hooks, patterns, and the ecosystem.
          Written by core team members and industry experts.
        </p>

        <div className="hero-panel__actions">
          <Link to="/articles" className="primary-button">
            Explore Articles →
          </Link>

          <Link to="/playground" className="secondary-button">
            Try Playground
          </Link>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-card__icon">
            <FileText size={22} />
          </div>
          <strong>50+</strong>
          <span>Articles</span>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon">
            <Star size={22} />
          </div>
          <strong>12</strong>
          <span>Authors</span>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon">
            <Tag size={22} />
          </div>
          <strong>8</strong>
          <span>Topics</span>
        </div>
      </section>

      <h2 className="section-title">⭐ Featured Deep Dives</h2>

      <section className="home-grid">
        {featured.map((article) => (
          <ArticleCard key={article.id} article={article} featured />
        ))}
      </section>

      <section className="list-grid">
        <div>
          <h2 className="section-title">
            <TrendingUp size={18} />
            Recently Published
          </h2>

          <div className="recent-list">
            {recent.map((article) => (
              <Link
                to={`/articles/${article.id}`}
                key={article.id}
                className="recent-row"
              >
                <div className="recent-row__icon">
                  {article.icon?.slice(0, 1) || article.author.charAt(0)}
                </div>

                <div className="recent-row__content">
                  <h4>{article.title}</h4>
                  <p>{article.author}</p>

                  <div className="tag-row">
                    {article.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="topic-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="section-title">Code Spotlight</h2>

          <div className="code-spotlight">
            <div className="code-spotlight__header">
              <div className="code-spotlight__dots">
                <span />
                <span />
                <span />
              </div>
              <span className="code-spotlight__lang">jsx</span>
              <div className="code-spotlight__actions">▷ ⧉</div>
            </div>

            <div className="code-spotlight__body">
              <pre>{spotlight.codeSnippet}</pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;