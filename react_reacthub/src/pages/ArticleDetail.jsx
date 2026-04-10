import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function ArticleDetail({ article }) {
  return (
    <Link to={`/article/${article.id}`} className="article-card">
      
      <div className={`article-card__gradient bg-gradient-to-br ${article.color}`} />

      <div className="article-card__inner">
        
        <div className="article-card__top">
          <div className="article-card__icon">
            {article.icon}
          </div>

          <span className="difficulty-badge">
            {article.difficulty}
          </span>
        </div>

        <div className="article-card__body">
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>

          <div className="tag-row">
            {article.tags.map((tag) => (
              <span key={tag} className="topic-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="article-card__footer">
          <div className="author-meta">
            <div className="author-avatar">
              {article.author[0]}
            </div>

            <div>
              <strong>{article.author}</strong>
              <span>{article.role}</span>
            </div>
          </div>

          <div className="article-meta-inline">
            <span>{article.readTime}</span>
            <ArrowUpRight size={16} />
          </div>
        </div>

      </div>
    </Link>
  );
}

export default ArticleDetail;