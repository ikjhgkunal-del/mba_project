import { teamMembers, siteConfig } from '@/data/posts';
import { IconTarget, IconFileText, IconBarChart } from '@/components/Icons';
import TeamPhoto from '@/components/TeamPhoto';

export const metadata = {
  title: 'About Us',
  description: `Meet the team behind ${siteConfig.name}. MBA students passionate about digital marketing and business innovation.`,
};

export default function AboutPage() {
  return (
    <>
      <div className="page-hero">
        <h1>About Us</h1>
        <p>
          We are MBA students exploring the intersection of digital marketing,
          technology, and business strategy through original research and analysis.
        </p>
      </div>

      <section className="section" id="team-section">
        <div className="section-header">
          <div className="section-label">Our Team</div>
          <h2 className="section-title">Meet the Contributors</h2>
          <p className="section-description">
            Each member brings unique expertise to our content and strategy.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="team-card" id={`team-member-${idx + 1}`}>
              <TeamPhoto name={member.name} photo={member.photo} />
              <h3>{member.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="project-info" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div className="section-label">Project</div>
          <h2 className="section-title">About This Project</h2>
        </div>

        <div className="strategy-card">
          <h3><IconTarget size={18} /> Objective</h3>
          <p>
            This website was created as part of our MBA Digital Marketing course
            assignment. The goal is to develop a blog, publish 15 original content
            pieces, promote them across digital platforms, and analyze the traffic
            generated through our promotion strategy.
          </p>
        </div>

        <div className="strategy-card">
          <h3><IconFileText size={18} /> Content Focus</h3>
          <p>
            Our blog covers the latest trends and strategies in digital marketing,
            including video marketing, AI personalization, social commerce, SEO,
            influencer marketing, content strategy, and more. Each article provides
            actionable insights for marketers and business professionals.
          </p>
        </div>

        <div className="strategy-card">
          <h3><IconBarChart size={18} /> Methodology</h3>
          <p>
            All content is original research and analysis. We combine industry
            reports, case studies, and academic frameworks to provide well-rounded
            perspectives on digital marketing topics. Traffic is tracked using
            analytics tools to measure the effectiveness of our promotion strategy.
          </p>
        </div>
      </section>
    </>
  );
}
