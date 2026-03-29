'use client';

import { useState } from 'react';
import PostCard from '@/components/PostCard';

export default function BlogListingClient({ posts, categories }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  return (
    <section className="section" id="blog-listing">
      <div className="category-filter" id="category-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
            id={`filter-${cat.toLowerCase().replace(/[\s&]/g, '-')}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="posts-grid">
        {filteredPosts.map((post) => (
          <PostCard key={post.id || post.slug} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '60px 0' }}>
          No posts found in this category.
        </p>
      )}
    </section>
  );
}
