import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, getPostBySlug } from '@/data/posts';
import { getDynamicPosts } from '@/lib/blogService';
import BlogEngagement from '@/components/BlogEngagement';
import { IconUser, IconCalendar, IconClock, IconArrowLeft } from '@/components/Icons';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  let post = getPostBySlug(slug);
  
  if (!post) {
    const dynamicPosts = await getDynamicPosts();
    post = dynamicPosts.find(p => p.slug === slug);
  }
  
  if (!post) return { title: 'Post Not Found' };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date || post.createdAt,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  let post = getPostBySlug(slug);
  
  if (!post) {
    const dynamicPosts = await getDynamicPosts();
    post = dynamicPosts.find(p => p.slug === slug);
  }

  if (!post) {
    notFound();
  }

  const isHtmlContent = /<[a-z][\s\S]*>/i.test(post.content);
  const paragraphs = isHtmlContent ? [] : post.content.split('\n\n').filter((p) => p.trim());

  return (
    <article className="article-page" id={`article-${post.slug}`}>
      <div className="article-header">
        <Link href="/blog" className="article-back" id="back-to-blog">
          <IconArrowLeft size={14} /> Back to all stories
        </Link>
        <span className="post-category">{post.category}</span>
        <h1>{post.title}</h1>
        <div className="article-meta">
          <div className="article-meta-item">
            <span className="article-meta-icon"><IconUser size={14} /></span>
            <span>{post.author}</span>
          </div>
          <div className="article-meta-item">
            <span className="article-meta-icon"><IconCalendar size={14} /></span>
            <span>{formatDate(post.date || post.createdAt)}</span>
          </div>
          <div className="article-meta-item">
            <span className="article-meta-icon"><IconClock size={14} /></span>
            <span>{post.readTime || '5 min read'}</span>
          </div>
        </div>
      </div>

      <div className="article-content">
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="article-image"
          />
        )}
        {isHtmlContent ? (
          <div className="rich-content" dangerouslySetInnerHTML={{ __html: post.content }} />
        ) : (
          paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))
        )}
      </div>

      <BlogEngagement slug={post.slug} />

      {/* Related posts */}
      <div className="section" style={{ maxWidth: '780px', margin: '0 auto', marginTop: '60px' }}>
        <div className="newsletter" id="post-cta">
          <h2>Enjoyed this article?</h2>
          <p>Explore more stories on digital marketing and business innovation.</p>
          <Link href="/blog" className="btn btn-primary" id="explore-more-btn">
            Explore All Stories →
          </Link>
        </div>
      </div>
    </article>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
