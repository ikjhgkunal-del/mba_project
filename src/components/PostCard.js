import Link from 'next/link';
import { IconStar } from './Icons';

export default function PostCard({ post, featured = false }) {
  if (featured) {
    return (
      <Link href={`/blog/${post.slug}`} className="post-card featured-card" id={`post-${post.slug}`}>
        <div>
          <div className="post-card-meta">
            <span className="featured-badge"><IconStar size={12} /> Featured</span>
            <span className="post-category">{post.category}</span>
            <span className="post-date">{formatDate(post.date)}</span>
          </div>
          {post.image ? (
            <div className="post-card-content-row">
              <img src={post.image} alt="" className="post-card-thumbnail" />
              <div className="post-card-text">
                <h3>{post.title}</h3>
                <p className="post-card-excerpt">{post.excerpt}</p>
              </div>
            </div>
          ) : (
            <>
              <h3>{post.title}</h3>
              <p className="post-card-excerpt">{post.excerpt}</p>
            </>
          )}
          <div className="post-card-footer">
            <span className="post-author">By {post.author}</span>
            <span className="post-read-more">
              Read Article →
            </span>
          </div>
        </div>
        <div className="featured-visual">
          <div className="featured-visual-pattern"></div>
          <span className="featured-visual-text">{post.category.split(' ')[0]}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="post-card" id={`post-${post.slug}`}>
      <div className="post-card-meta">
        <span className="post-category">{post.category}</span>
        <span className="post-date">{formatDate(post.date)}</span>
        <span className="post-read-time">{post.readTime}</span>
      </div>
      {post.image ? (
        <div className="post-card-content-row">
          <img src={post.image} alt="" className="post-card-thumbnail" />
          <div className="post-card-text">
            <h3>{post.title}</h3>
            <p className="post-card-excerpt">{post.excerpt}</p>
          </div>
        </div>
      ) : (
        <>
          <h3>{post.title}</h3>
          <p className="post-card-excerpt">{post.excerpt}</p>
        </>
      )}
      <div className="post-card-footer">
        <span className="post-author">By {post.author}</span>
        <span className="post-read-more">
          Read More →
        </span>
      </div>
    </Link>
  );
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
