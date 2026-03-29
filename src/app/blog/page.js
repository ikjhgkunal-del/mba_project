import Link from 'next/link';
import PostCard from '@/components/PostCard';
import { posts as staticPosts, getAllCategories } from '@/data/posts';
import { getDynamicPosts } from '@/lib/blogService';
import BlogListingClient from './BlogListingClient';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const dynamicPosts = await getDynamicPosts();
  const allPosts = [...staticPosts, ...dynamicPosts];
  
  // Get unique categories from both static and dynamic
  const dynamicCategories = dynamicPosts.map(p => p.category).filter(Boolean);
  const allCategories = ['All', ...new Set([...getAllCategories(), ...dynamicCategories])];

  return (
    <>
      <div className="page-hero" style={{ position: 'relative' }}>
        <h1>All Stories</h1>
        <p>
          {allPosts.length} in-depth articles covering the latest in digital marketing, business strategy, and innovation.
        </p>
        <Link 
          href="/blog/new" 
          className="btn btn-primary" 
          style={{ position: 'absolute', top: 'calc(var(--header-height) + 60px)', right: '20px' }}
        >
          + New Post
        </Link>
      </div>

      <BlogListingClient posts={allPosts} categories={allCategories} />
    </>
  );
}
