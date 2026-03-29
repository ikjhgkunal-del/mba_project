import Link from 'next/link';
import { siteConfig } from '@/data/posts';

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>{siteConfig.name}</h3>
          <p>{siteConfig.description}</p>
        </div>

        <div>
          <h4 className="footer-heading">Navigation</h4>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/blog">All Posts</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/strategy">Promotion Strategy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li><Link href="/blog">Video Marketing</Link></li>
            <li><Link href="/blog">AI &amp; Marketing</Link></li>
            <li><Link href="/blog">Social Media</Link></li>
            <li><Link href="/blog">SEO</Link></li>
            <li><Link href="/blog">Content Marketing</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {siteConfig.name}. Created for MBA Digital Marketing Project.</p>
      </div>
    </footer>
  );
}
