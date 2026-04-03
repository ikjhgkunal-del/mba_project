'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createPost } from '@/lib/blogService';
import { IconUpload } from '@/components/Icons';

export default function NewBlogPost() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState('');
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    author: '',
    readTime: '5 min read',
    date: new Date().toISOString().split('T')[0]
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const compressImage = (file, maxWidth = 800, quality = 0.8) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be under 5MB');
      return;
    }

    try {
      const compressed = await compressImage(file);
      setImagePreview(compressed);
      setImageBase64(compressed);
    } catch (err) {
      alert('Failed to process image');
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageBase64('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const generateSlug = (title) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;
    
    setIsSubmitting(true);
    
    try {
      const slug = generateSlug(formData.title);
      const postData = {
        ...formData,
        author: formData.author || 'Admin',
        slug
      };

      if (imageBase64) {
        postData.image = imageBase64;
      }

      await createPost(postData);
      alert('Post created successfully!');
      router.push(`/blog/${slug}`);
    } catch (error) {
      console.warn('Error creating post:', error);
      if (error.message && error.message.includes('timed out')) {
        alert('Could not connect to the database (timed out). Please make sure Cloud Firestore API is enabled in your Google Cloud Console for project "mbaproject-53e0b".');
      } else if (error.code === 'permission-denied') {
        alert('Permission denied. Please enable Cloud Firestore API and check your Firestore security rules.');
      } else {
        alert('Failed to create post: ' + (error.message || 'Unknown error. Check Firebase configuration.'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <form onSubmit={handleLogin} style={{ padding: '40px', border: '1px solid var(--border)', background: 'var(--bg)', maxWidth: '400px', width: '100%' }}>
          <h2 style={{ marginBottom: '8px', fontSize: '1.2rem' }}>Owner Access</h2>
          <p style={{ marginBottom: '24px', fontSize: '0.85rem', color: 'var(--text-light)' }}>Enter the password to create a new blog post.</p>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-lighter)' }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--border-dark)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', outline: 'none' }}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
        </form>
      </div>
    );
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    border: '1px solid var(--border)',
    background: 'var(--bg)',
    color: 'var(--text)',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.9rem',
    outline: 'none'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '6px',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: 'var(--text-lighter)'
  };

  return (
    <div className="section" style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ paddingTop: 'calc(var(--header-height) + 20px)' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Create New Post</h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '40px' }}>
          Write and publish a new blog post. It will be saved to the database and visible to all visitors.
        </p>
      
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={labelStyle}>Title *</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter the blog post title"
              style={inputStyle}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Category *</label>
              <input 
                type="text" 
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Social Media"
                style={inputStyle}
                required
              />
            </div>
            <div>
              <label style={labelStyle}>Author</label>
              <input 
                type="text" 
                name="author"
                value={formData.author}
                onChange={handleChange}
                placeholder="Author name"
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Publish Date</label>
              <input 
                type="date" 
                name="date"
                value={formData.date}
                onChange={handleChange}
                style={{ ...inputStyle, fontFamily: 'var(--font-mono)' }}
              />
            </div>
            <div>
              <label style={labelStyle}>Read Time</label>
              <input 
                type="text" 
                name="readTime"
                value={formData.readTime}
                onChange={handleChange}
                placeholder="e.g. 5 min read"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label style={labelStyle}>Blog Image (Optional)</label>
            {!imagePreview ? (
              <div className="image-upload-area">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <IconUpload size={24} />
                  <span className="image-upload-label">
                    Click or drag to upload an image
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-lighter)' }}>
                    JPEG, PNG up to 5MB. Will be compressed to 80% quality.
                  </span>
                </div>
              </div>
            ) : (
              <div style={{ position: 'relative' }}>
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="image-preview"
                  style={{ display: 'block', width: '100%', maxWidth: '300px' }}
                />
                <button
                  type="button"
                  onClick={removeImage}
                  style={{
                    marginTop: '8px',
                    padding: '4px 12px',
                    border: '1px solid var(--border)',
                    background: 'var(--bg)',
                    color: 'var(--text-light)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}
                >
                  Remove Image
                </button>
              </div>
            )}
          </div>

          <div>
            <label style={labelStyle}>Excerpt *</label>
            <textarea 
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="A brief summary that appears on the blog listing page..."
              style={{ ...inputStyle, minHeight: '80px', resize: 'vertical', lineHeight: '1.6' }}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Content *</label>
            <textarea 
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your full blog post content here. Separate paragraphs with blank lines..."
              style={{ ...inputStyle, minHeight: '300px', resize: 'vertical', lineHeight: '1.8' }}
              required
            />
          </div>
          
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ opacity: isSubmitting ? 0.5 : 1 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Publishing...' : 'Publish Post'}
            </button>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-lighter)' }}>
              Post will be visible to all visitors immediately.
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
