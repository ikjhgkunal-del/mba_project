import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FirebaseErrorSuppressor from '@/components/FirebaseErrorSuppressor';
import { siteConfig } from '@/data/posts';

export const metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'digital marketing',
    'business strategy',
    'innovation',
    'SEO',
    'social media marketing',
    'content marketing',
    'MBA project',
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <FirebaseErrorSuppressor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

