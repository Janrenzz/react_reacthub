import { ArrowUpRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import TopicPill from './TopicPill';

function ArticleCard({ article, featured = false, compact = false }) {
  const cardClass = [
    'article-card',
    featured ? 'article-card--featured' : '',
    compact ? 'article-card--compact' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Link to={`/articles/${article.id}`} className={cardClass}>
      <div className={`article-card__gradient bg-gradient-to-br ${article.color}`} />

      <div className="article-card__inner">
        <div className="article-card__top">
          <div className="article-card__icon">{article.icon?.slice(0, 1) || 'R'}</div>
          <span className="difficulty-badge">{article.difficulty}</span>
        </div>

        <div className="article-card__body">
          <h3>{article.title}</h3>

          {!compact && <p>{article.excerpt}</p>}

          <div className="tag-row">
            {article.tags?.slice(0, compact ? 2 : 3).map((tag) => (
              <TopicPill key={tag} label={tag} />
            ))}
          </div>
        </div>

        <div className="article-card__footer">
          <div className="author-meta">
            <div className="author-avatar">{article.author?.charAt(0)}</div>
            <div>
              <strong>{article.author}</strong>
              <span>{article.role}</span>
            </div>
          </div>

          <div className="article-meta-inline">
            <span>
              <Clock3 size={15} />
              {article.readTime}
            </span>
            <ArrowUpRight size={16} />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ArticleCard;