'use client';
import { useData, sectionHeading } from './DataProvider';
import { Icons } from './Icons';

const DEFAULT_COLLABORATIONS = {
  headline: 'Building stronger connections between academia, research and industry',
  subtitle: 'Dr. Vishal Sahebrao Badgujar actively collaborates with academic institutions, universities, professional bodies, and industry ecosystems to advance engineering education, research, and student innovation.',
  institutions: [
    {
      id: 'col1',
      name: 'A.P. Shah Institute of Technology (APSIT), Thane',
      role: 'Assistant Professor (IT Dept.), Red Hat Academy Coordinator, DevOps Club & NPTEL Local Chapter SPOC',
    },
    {
      id: 'col2',
      name: 'University of Mumbai',
      role: 'Paper Setter, External Examiner & Evaluator, and Avishkar Research Project Mentor',
    },
    {
      id: 'col3',
      name: 'Fr. Conceicao Rodrigues College of Engineering (CRCE), Bandra',
      role: 'Invited Speaker — ISTE Approved STTP on Deployment & Workflow Automation',
    },
    {
      id: 'col4',
      name: 'Vidyalankar Institute of Technology (VIT), Pune',
      role: 'Expert Talk — CSI Pune Chapter Approved Session on Cloud Security & Careers',
    },
    {
      id: 'col5',
      name: "Padmabhushan Vasantdada Patil Pratishthan's College of Engineering (PVPPCOE), Sion",
      role: 'Former Assistant Professor & Invited Expert Speaker on SDG Project Mapping',
    },
    {
      id: 'col6',
      name: 'Vishwakarma University, Pune',
      role: 'Former Assistant Professor — Department of Computer Engineering',
    },
    {
      id: 'col7',
      name: 'Red Hat Academy & Blue Prism / EduSkills',
      role: 'Certified Program Educator, Learning Community Ambassador & RPA Educator',
    },
    {
      id: 'col8',
      name: 'NPTEL / IIT Madras (Ministry of Education, Govt. of India)',
      role: 'Technical Reviewer & Translator — STAR QC Awardee',
    },
  ],
  areas: [
    { id: 'area1', title: 'AI, Machine Learning & Cyber Security Workshops' },
    { id: 'area2', title: 'Faculty Development Programs (FDPs) & STTPs' },
    { id: 'area3', title: 'Cloud Computing, DevOps & Red Hat Academy Training' },
    { id: 'area4', title: 'Joint Research, Publications & Patent Guidance' },
    { id: 'area5', title: 'UG Project Mentoring & Hackathon Evaluation' },
    { id: 'area6', title: 'Guest Lectures, Expert Talks & Curriculum Advisory' },
  ],
  ctaTitle: 'Partner with Dr. Vishal Sahebrao Badgujar',
  ctaDescription: 'Colleges, universities, research groups, and industry partners can connect for workshops, guest lectures, FDPs, collaborative research, and student mentoring programs.',
  ctaButtonText: 'Discuss a Collaboration',
};

export default function Collaborations() {
  const d = useData();
  const collab = {
    ...DEFAULT_COLLABORATIONS,
    ...(d.collaborations || {}),
    institutions: d.collaborations?.institutions?.length ? d.collaborations.institutions : DEFAULT_COLLABORATIONS.institutions,
    areas: d.collaborations?.areas?.length ? d.collaborations.areas : DEFAULT_COLLABORATIONS.areas,
  };

  const handleDiscuss = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const subjectInput = contactEl.querySelector('input[name="Subject"]');
        if (subjectInput) {
          subjectInput.focus({ preventScroll: true });
        }
      }, 600);
    }
  };

  return (
    <section className="section section-alt">
      <div className="section-title-wrapper">
        <span className="section-bg-text">COLLABORATIONS</span>
        <h2 className="section-title">{sectionHeading(d, 'collaborations', 'Collaborations')}</h2>
      </div>

      <div className="collab-wrapper">
        {/* Intro */}
        <div className="collab-hero">
          <h3>{collab.headline}</h3>
          <p>{collab.subtitle}</p>
        </div>

        {/* Institutional Collaborations */}
        <div className="collab-block">
          <h4 className="collab-subheading">Institutional & Academic Collaborations</h4>
          <div className="collab-grid">
            {collab.institutions.map((inst, idx) => (
              <div className="collab-card" key={inst.id || idx}>
                <h5>{inst.name}</h5>
                {inst.role && <p>{inst.role}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Areas of Collaboration */}
        <div className="collab-block">
          <h4 className="collab-subheading">Areas of Collaboration</h4>
          <ul className="collab-ticks">
            {collab.areas.map((area, idx) => {
              const label = typeof area === 'string' ? area : area.title;
              return (
                <li key={area.id || idx}>
                  <span className="collab-tick-icon">{Icons.checkCircle}</span>
                  <span>{label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* CTA Banner */}
        <div className="collab-cta">
          <h4>{collab.ctaTitle}</h4>
          <p>{collab.ctaDescription}</p>
          <button type="button" className="btn-primary collab-cta-btn" onClick={handleDiscuss}>
            {collab.ctaButtonText} →
          </button>
        </div>
      </div>
    </section>
  );
}
