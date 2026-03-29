'use client';

import { useState, useEffect } from 'react';

export default function BlogEngagement({ slug }) {
  const [engagement, setEngagement] = useState({ views: 0, likes: 0, comments: [] });
  const [commentText, setCommentText] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [hasLiked, setHasLiked] = useState(false);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [firebaseConnected, setFirebaseConnected] = useState(true);
  const [commentSaved, setCommentSaved] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadEngagement() {
      try {
        const { incrementViews, getEngagement } = await import('@/lib/blogService');
        
        // Use sessionStorage to ensure we only count 1 view per session
        // This stops React StrictMode from double-counting in development,
        // and stops users from artificially inflating views by refreshing.
        try {
          const viewedKey = `viewed_${slug}`;
          if (!sessionStorage.getItem(viewedKey)) {
            await incrementViews(slug);
            sessionStorage.setItem(viewedKey, 'true');
          }
        } catch (e) {
          // Fallback if sessionStorage is blocked
        }
        
        try {
          const data = await getEngagement(slug);
          if (!cancelled && data) {
            setEngagement(data);
            // If we got default data AND no real data, firebase might be down
            if (data.views === 0 && data.likes === 0 && data.comments.length === 0) {
              // Could be a new post or firebase is down - we don't know for sure
              // Don't mark as disconnected just because data is empty
            }
          }
        } catch (e) {
          if (!cancelled) setFirebaseConnected(false);
        }
      } catch (e) {
        if (!cancelled) setFirebaseConnected(false);
      }
      if (!cancelled) setIsLoading(false);
    }

    // Check localStorage for liked posts
    try {
      const likedPosts = JSON.parse(localStorage.getItem('likedPosts') || '[]');
      if (likedPosts.includes(slug)) {
        setHasLiked(true);
      }
    } catch (e) {}

    loadEngagement();

    return () => { cancelled = true; };
  }, [slug]);

  const handleLike = async () => {
    if (hasLiked) return;
    setHasLiked(true);

    try {
      const likedPosts = JSON.parse(localStorage.getItem('likedPosts') || '[]');
      likedPosts.push(slug);
      localStorage.setItem('likedPosts', JSON.stringify(likedPosts));
    } catch (e) {}

    setEngagement(prev => ({ ...prev, likes: prev.likes + 1 }));

    try {
      const { incrementLikes } = await import('@/lib/blogService');
      await incrementLikes(slug);
    } catch (e) {}
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setIsSubmittingComment(true);
    setCommentSaved(false);

    const newComment = {
      text: commentText.trim(),
      date: new Date().toISOString(),
      author: commentAuthor.trim() || 'Anonymous'
    };

    // Optimistically update the UI immediately
    setEngagement(prev => ({
      ...prev,
      comments: [...prev.comments, newComment]
    }));

    setCommentText('');
    setCommentAuthor('');

    try {
      const { addComment } = await import('@/lib/blogService');
      await addComment(slug, newComment);
      setCommentSaved(true);
      setTimeout(() => setCommentSaved(false), 3000);
    } catch (e) {
      // Comment shows in UI even if save fails (optimistic update)
      console.warn('Comment may not have been saved to database');
    }
    
    setIsSubmittingComment(false);
  };

  if (isLoading) {
    return (
      <div style={{ marginTop: '60px', borderTop: '2px solid var(--border)', paddingTop: '40px', maxWidth: '660px', margin: '60px auto 0', padding: '40px 20px 0' }}>
        <p style={{ color: 'var(--text-lighter)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>Loading engagement...</p>
      </div>
    );
  }

  return (
    <div style={{ marginTop: '60px', borderTop: '2px solid var(--border)', paddingTop: '40px', maxWidth: '660px', margin: '60px auto 0', padding: '40px 20px 0' }}>

      {!firebaseConnected && (
        <div style={{
          padding: '16px 20px',
          border: '1px solid var(--border)',
          background: 'var(--surface)',
          marginBottom: '24px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--text-light)'
        }}>
          ⚠️ Database connection issue. Engagement features may be limited. Make sure Cloud Firestore API is enabled in your{' '}
          <a href="https://console.developers.google.com/apis/api/firestore.googleapis.com/overview?project=mbaproject-53e0b" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text)', textDecoration: 'underline' }}>
            Google Cloud Console
          </a>
          , and Firestore rules allow read/write.
        </div>
      )}

      {/* Views & Likes */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '40px', paddingBottom: '24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-light)' }}>
          <span style={{ fontSize: '1.1rem' }}>👁️</span>
          <strong style={{ color: 'var(--text)' }}>{engagement.views}</strong> views
        </div>
        <button
          onClick={handleLike}
          disabled={hasLiked}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 18px',
            border: hasLiked ? '1px solid var(--border)' : '1px solid var(--border-dark)',
            background: hasLiked ? 'var(--surface)' : 'var(--bg)',
            color: hasLiked ? 'var(--text-lighter)' : 'var(--text)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            fontWeight: '600',
            cursor: hasLiked ? 'default' : 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            opacity: hasLiked ? 0.7 : 1
          }}
        >
          <span style={{ fontSize: '1rem' }}>{hasLiked ? '❤️' : '🤍'}</span>
          <strong>{engagement.likes}</strong> {hasLiked ? 'liked' : 'like'}
        </button>
      </div>

      {/* Comments Section */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', fontWeight: '700', marginBottom: '24px' }}>
          Comments ({engagement.comments.length})
        </h3>

        <form onSubmit={handleCommentSubmit} style={{ marginBottom: '32px' }}>
          <div style={{ marginBottom: '12px' }}>
            <input
              type="text"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              placeholder="Your name (optional)"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                color: 'var(--text)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
          </div>
          <div style={{ marginBottom: '12px' }}>
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment... (no login required)"
              style={{
                width: '100%',
                minHeight: '100px',
                padding: '14px',
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                color: 'var(--text)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                lineHeight: '1.6',
                outline: 'none',
                resize: 'vertical'
              }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmittingComment || !commentText.trim()}
              style={{ opacity: (isSubmittingComment || !commentText.trim()) ? 0.5 : 1 }}
            >
              {isSubmittingComment ? 'Posting...' : 'Post Comment'}
            </button>
            {commentSaved && (
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22c55e' }}>
                ✓ Comment saved
              </span>
            )}
          </div>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {engagement.comments.map((comment, idx) => (
            <div key={idx} style={{
              padding: '20px 0',
              borderBottom: '1px solid var(--border)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <strong style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {comment.author || 'Anonymous'}
                </strong>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-lighter)'
                }}>
                  {new Date(comment.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: '1.7', color: 'var(--text-light)' }}>
                {comment.text}
              </p>
            </div>
          ))}
          {engagement.comments.length === 0 && (
            <p style={{
              color: 'var(--text-lighter)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              padding: '24px 0',
              textAlign: 'center',
              borderBottom: '1px solid var(--border)'
            }}>
              No comments yet. Be the first to share your thoughts!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
