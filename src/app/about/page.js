import { teamMembers, siteConfig } from '@/data/posts';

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
              <div className="team-avatar">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <h3>{member.name}</h3>
              <p className="team-roll">Roll No: {member.rollNo}</p>
              <p className="team-role">{member.role}</p>
              <span className="team-contribution">
                Contribution: {member.contribution}
              </span>
              <p className="team-bio">{member.bio}</p>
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
          <h3>🎯 Objective</h3>
          <p>
            This website was created as part of our MBA Digital Marketing course
            assignment. The goal is to develop a blog, publish 15 original content
            pieces, promote them across digital platforms, and analyze the traffic
            generated through our promotion strategy.
          </p>
        </div>

        <div className="strategy-card">
          <h3>📝 Content Focus</h3>
          <p>
            Our blog covers the latest trends and strategies in digital marketing,
            including video marketing, AI personalization, social commerce, SEO,
            influencer marketing, content strategy, and more. Each article provides
            actionable insights for marketers and business professionals.
          </p>
        </div>

        <div className="strategy-card">
          <h3>📊 Methodology</h3>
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
