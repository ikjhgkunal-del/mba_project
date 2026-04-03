import { IconCalendar, IconMegaphone, IconRefresh, IconBarChart } from '@/components/Icons';

export const metadata = {
  title: 'Promotion Strategy',
  description: 'Our digital marketing promotion strategy — platforms used, logic, and rationale for maximum traffic generation.',
};

export default function StrategyPage() {
  return (
    <>
      <div className="page-hero">
        <h1>Promotion Strategy</h1>
        <p>
          Our unique promotion approach to generate maximum traffic across digital platforms.
        </p>
      </div>

      <section className="section" id="strategy-overview">
        <div className="section-header">
          <div className="section-label">Overview</div>
          <h2 className="section-title">Platform Strategy &amp; Rationale</h2>
          <p className="section-description">
            We selected platforms based on audience reach, content format compatibility, and engagement potential.
          </p>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="strategy-table" id="strategy-table">
            <thead>
              <tr>
                <th>Platform / Website</th>
                <th>Logic / Rationale</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>LinkedIn</strong></td>
                <td>
                  Primary platform for professional content distribution. Our digital marketing
                  and business strategy articles resonate strongly with MBA students, marketing
                  professionals, and business decision-makers. LinkedIn's algorithm favors
                  long-form content and articles, making it ideal for driving quality traffic.
                </td>
              </tr>
              <tr>
                <td><strong>Instagram</strong></td>
                <td>
                  Used for visual storytelling through carousels, stories, and reels.
                  We create visually engaging summaries of each blog post to capture
                  attention in the feed and drive traffic via link-in-bio. Instagram Reels
                  help reach beyond our existing followers.
                </td>
              </tr>
              <tr>
                <td><strong>WhatsApp</strong></td>
                <td>
                  Leveraging WhatsApp Status and group sharing for direct, high-open-rate
                  distribution. With 98%+ open rates, WhatsApp ensures our content reaches
                  our immediate network effectively. We use curated article summaries with
                  direct links.
                </td>
              </tr>
              <tr>
                <td><strong>X (Twitter)</strong></td>
                <td>
                  Real-time engagement and hashtag-driven discovery. We create tweet threads
                  summarizing key insights from each article, using relevant hashtags like
                  #DigitalMarketing, #MBA, #MarketingStrategy to reach broader audiences
                  interested in these topics.
                </td>
              </tr>
              <tr>
                <td><strong>Reddit</strong></td>
                <td>
                  Targeted sharing in relevant subreddits (r/marketing, r/digitalmarketing,
                  r/entrepreneur, r/socialmedia) to reach engaged, niche communities. Reddit
                  audiences value in-depth, informative content which aligns with our article
                  format.
                </td>
              </tr>
              <tr>
                <td><strong>Email / Direct Sharing</strong></td>
                <td>
                  Personal outreach to classmates, professors, and professional contacts
                  with curated article recommendations. Direct sharing has the highest
                  conversion rate for driving actual website visits.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" id="strategy-details" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div className="section-label">Execution</div>
          <h2 className="section-title">Execution Plan</h2>
        </div>

        <div className="strategy-card">
          <h3><IconCalendar size={18} /> Phase 1: Content Publication (March 16–28, 2026)</h3>
          <p>
            Publish all 15 stories on the blog with SEO-optimized titles, meta descriptions,
            and structured content. Each post is published with a specific date after March 15,
            2026 as required. Posts are sequenced to build narrative coherence, starting with
            foundational topics (video marketing, AI, social commerce) and progressing to
            advanced strategies (ROAS optimization, privacy-first marketing, future trends).
          </p>
        </div>

        <div className="strategy-card">
          <h3><IconMegaphone size={18} /> Phase 2: Initial Promotion (March 18–31, 2026)</h3>
          <p>
            Each published article is promoted across all platforms within 24-48 hours of
            publication. LinkedIn posts feature key insights with article links. Instagram
            carousels highlight 5-7 key takeaways per article. Twitter threads break down
            each article into 5-8 tweet insights. WhatsApp Status updates share daily
            article highlights.
          </p>
        </div>

        <div className="strategy-card">
          <h3><IconRefresh size={18} /> Phase 3: Sustained Engagement (April 2026)</h3>
          <p>
            Continue sharing content through cross-referencing articles, creating themed
            content bundles (e.g., "The Complete Guide to Digital Marketing in 2026"),
            and engaging with audience comments and discussions across platforms. Re-share
            top-performing content with new angles and updated insights.
          </p>
        </div>

        <div className="strategy-card">
          <h3><IconBarChart size={18} /> Phase 4: Analytics &amp; Reporting</h3>
          <p>
            Track traffic sources, page views, session duration, bounce rates, and
            user demographics using Google Analytics 4 integrated with our website.
            Compile a comprehensive traffic analysis report showing the impact of
            each platform and content piece on overall website engagement.
          </p>
        </div>
      </section>

      <section className="section" id="content-calendar" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div className="section-label">Calendar</div>
          <h2 className="section-title">Content Publication Calendar</h2>
          <p className="section-description">
            All 15 stories published with dates after March 15, 2026.
          </p>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="strategy-table" id="content-calendar-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Article Title</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>16 Mar 2026</td><td>The Rise of Short-Form Video Marketing in 2026</td><td>Video Marketing</td></tr>
              <tr><td>2</td><td>17 Mar 2026</td><td>AI-Powered Personalization: The Future of Customer Experience</td><td>AI & Marketing</td></tr>
              <tr><td>3</td><td>18 Mar 2026</td><td>Social Commerce: When Social Media Becomes the Storefront</td><td>Social Media</td></tr>
              <tr><td>4</td><td>19 Mar 2026</td><td>SEO Strategies for the Zero-Click Search Era</td><td>SEO</td></tr>
              <tr><td>5</td><td>20 Mar 2026</td><td>Why Micro and Nano Influencers Are Winning the Marketing Game</td><td>Influencer Marketing</td></tr>
              <tr><td>6</td><td>21 Mar 2026</td><td>Email Marketing Is Not Dead — It's Thriving</td><td>Email Marketing</td></tr>
              <tr><td>7</td><td>22 Mar 2026</td><td>The Storytelling Framework That Makes Content Go Viral</td><td>Content Marketing</td></tr>
              <tr><td>8</td><td>23 Mar 2026</td><td>Mastering Google Analytics 4: A Marketer's Essential Guide</td><td>Analytics</td></tr>
              <tr><td>9</td><td>24 Mar 2026</td><td>Building a Brand Community in the Digital Age</td><td>Brand Strategy</td></tr>
              <tr><td>10</td><td>25 Mar 2026</td><td>Podcast Marketing: The Untapped Channel for Brand Growth</td><td>Content Marketing</td></tr>
              <tr><td>11</td><td>25 Mar 2026</td><td>Marketing in a Privacy-First World: Strategies That Work</td><td>Data & Privacy</td></tr>
              <tr><td>12</td><td>26 Mar 2026</td><td>WhatsApp Marketing: Unlocking India's Most Powerful Channel</td><td>Messaging Marketing</td></tr>
              <tr><td>13</td><td>27 Mar 2026</td><td>Maximizing ROAS: Advanced Performance Marketing Tactics</td><td>Performance Marketing</td></tr>
              <tr><td>14</td><td>27 Mar 2026</td><td>User-Generated Content: Turning Customers Into Your Best Marketers</td><td>Content Strategy</td></tr>
              <tr><td>15</td><td>28 Mar 2026</td><td>The Future Is Now: Digital Marketing Trends Shaping 2026 and Beyond</td><td>Industry Trends</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
