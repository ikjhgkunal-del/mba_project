import Link from 'next/link';
import PostCard from '@/components/PostCard';
import { posts as staticPosts, siteConfig } from '@/data/posts';
import { getDynamicPosts } from '@/lib/blogService';

// Force dynamic rendering since we are fetching from Firestore
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const dynamicPosts = await getDynamicPosts();
  const allPosts = [...staticPosts, ...dynamicPosts];
  
  // Sort and filter for featured and recent
  const featured = allPosts.filter(p => p.featured);
  const recent = [...allPosts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  
  // Use featured if available, otherwise show recent posts
  const displayFeatured = featured.length > 0 ? featured : recent.slice(0, 2);

  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Digital Marketing Insights
          </div>
          <h1>
            Navigate the <span className="gradient-text">Digital Future</span> with Clarity
          </h1>
          <p>
            {siteConfig.description}
          </p>
          <div className="hero-actions">
            <Link href="/blog" className="btn btn-primary" id="hero-cta-blog">
              Explore Articles
            </Link>
            <Link href="/about" className="btn btn-secondary" id="hero-cta-about">
              Meet Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="section" style={{ paddingBottom: 0 }}>
        <div className="stats-grid" id="stats-section">
          <div className="stat-card animate-in">
            <div className="stat-number">{allPosts.length}</div>
            <div className="stat-label">Published Stories</div>
          </div>
          <div className="stat-card animate-in animate-delay-1">
            <div className="stat-number">10+</div>
            <div className="stat-label">Topics Covered</div>
          </div>
          <div className="stat-card animate-in animate-delay-2">
            <div className="stat-number">5+</div>
            <div className="stat-label">Platforms Used</div>
          </div>
          <div className="stat-card animate-in animate-delay-3">
            <div className="stat-number">300+</div>
            <div className="stat-label">Words Per Story</div>
          </div>
        </div>
      </div>

      {/* Featured Posts */}
      {displayFeatured.length > 0 && (
        <section className="section" id="featured-section">
          <div className="section-header">
            <div className="section-label">Featured</div>
            <h2 className="section-title">Editor&apos;s Picks</h2>
            <p className="section-description">
              Our most impactful stories on digital marketing, technology, and business innovation.
            </p>
          </div>
          <div className="posts-grid">
            {displayFeatured.slice(0, 1).map((post) => (
              <PostCard key={post.id || post.slug} post={post} featured />
            ))}
            {displayFeatured.slice(1, 3).map((post) => (
              <PostCard key={post.id || post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Recent Posts */}
      {recent.length > 0 && (
        <section className="section" id="recent-section">
          <div className="section-header">
            <div className="section-label">Latest</div>
            <h2 className="section-title">Recent Stories</h2>
            <p className="section-description">
              Stay up to date with the latest insights and analysis from our team.
            </p>
          </div>
          <div className="posts-grid">
            {recent.map((post) => (
              <PostCard key={post.id || post.slug} post={post} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/blog" className="btn btn-secondary" id="view-all-posts">
              View All {allPosts.length} Stories →
            </Link>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="newsletter" id="newsletter-section">
          <h2>Stay in the Loop</h2>
          <p>Get the latest digital marketing insights delivered to your inbox.</p>
          <div className="newsletter-form">
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your email address"
              id="newsletter-email"
            />
            <button className="btn btn-primary" id="newsletter-submit">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
}
