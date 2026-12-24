'use client';
import { useState } from 'react';
import { useData, sectionHeading } from './DataProvider';
import { Icons, profileIcon } from './Icons';

export default function Contact() {
  const d = useData();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError('');

    const formData = new FormData(e.target);
    const data = {
      name: formData.get('Name'),
      email: formData.get('Email'),
      phone: formData.get('Phone'),
      subject: formData.get('Subject'),
      role: formData.get('Role'),
      message: formData.get('Message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (res.ok) {
        setSuccess(true);
        e.target.reset();
      } else {
        setError(result.error || 'Failed to send message.');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const phoneDigits = (d.personal.phone || '').replace(/\D/g, '');
  const whatsappUrl = phoneDigits ? `https://wa.me/${phoneDigits}` : '#';

  return (
    <section className="section section-white">
      <div className="section-title-wrapper">
        <span className="section-bg-text">CONTACT</span>
        <h2 className="section-title">{sectionHeading(d, 'contact', 'Contact Me')}</h2>
      </div>

      {/* Intro inspired by reference contact layout */}
      <div className="contact-intro">
        <h3>Have an academic requirement, research idea, or collaboration proposal?</h3>
        <p>
          Open to guest lectures, college workshops, Faculty Development Programs (FDPs),
          STTPs, research collaborations, patent guidance, technical consultancy, and student mentoring
          in Cyber Security, AI/ML, Cloud Computing, and DevOps.
        </p>
      </div>

      {/* Split Layout: Left info cards + Right email form */}
      <div className="contact-split-grid">
        {/* LEFT COLUMN */}
        <div className="contact-audience-col">
          <div className="contact-audience-card">
            <h4>For Colleges &amp; Institutions</h4>
            <p>
              Workshops, guest lectures, Faculty Development Programs (FDPs), STTPs,
              Red Hat Academy &amp; DevOps training, and NBA/academic consultancy.
            </p>
          </div>

          <div className="contact-audience-card">
            <h4>For Research &amp; Industry Partners</h4>
            <p>
              Collaborative research, Scopus/IEEE publications, patent &amp; copyright guidance,
              journal reviewing, and consultancy in Cyber Security, AI &amp; Cloud.
            </p>
          </div>

          <div className="contact-audience-card">
            <h4>For Students &amp; Innovators</h4>
            <p>
              UG/PG project mentoring, Smart India Hackathon guidance, research writing support,
              open-source learning, and technical career mentoring.
            </p>
          </div>

          <div className="contact-profile-card">
            <h4>{d.personal.name}</h4>
            <p className="contact-profile-role">
              {d.personal.title}
              <br />
              {d.personal.department}
              <br />
              {d.personal.institution}
              {d.personal.university ? (
                <>
                  <br />
                  {d.personal.university}
                </>
              ) : null}
            </p>
            <div className="contact-profile-details">
              <div>
                <span className="contact-detail-icon">{Icons.mail}</span>
                <a href={`mailto:${d.personal.email}`}>{d.personal.email}</a>
              </div>
              <div>
                <span className="contact-detail-icon">{Icons.phone}</span>
                <span>
                  WhatsApp / Phone:{' '}
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    {d.personal.phone}
                  </a>
                </span>
              </div>
              {d.personal.address && (
                <div>
                  <span className="contact-detail-icon">{Icons.mapPin}</span>
                  <span>{d.personal.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Existing Email Form */}
        <div className="contact-form-card">
          <h3>Send a Message</h3>
          <form onSubmit={handleSubmit} className="contact-email-form">
            {success && (
              <div className="contact-alert contact-alert-success">
                Your message was sent successfully!
              </div>
            )}
            {error && (
              <div className="contact-alert contact-alert-error">
                {error}
              </div>
            )}

            <div className="contact-form-row">
              <input type="text" name="Name" placeholder="Your Name*" required disabled={loading} className="contact-input" />
              <input type="email" name="Email" placeholder="Email Address*" required disabled={loading} className="contact-input" />
            </div>
            <div className="contact-form-row">
              <input type="text" name="Phone" placeholder="Your Phone Number" disabled={loading} className="contact-input" />
              <input type="text" name="Subject" placeholder="Your Subject" disabled={loading} className="contact-input" />
            </div>
            <div className="contact-field-group">
              <label htmlFor="contact-role" className="contact-field-label">I am a</label>
              <select id="contact-role" name="Role" defaultValue="College or institution" disabled={loading} className="contact-input contact-select">
                <option value="College or institution">College or institution</option>
                <option value="Business">Business</option>
                <option value="Student">Student</option>
                <option value="Entrepreneur">Entrepreneur</option>
              </select>
            </div>
            <textarea name="Message" placeholder="Write Message*" required rows="6" disabled={loading} className="contact-input contact-textarea"></textarea>
            <button type="submit" disabled={loading} className="contact-submit-btn">
              {loading ? 'SENDING...' : 'SUBMIT NOW'}
            </button>
          </form>
        </div>
      </div>

      {/* Social Profiles */}
      <div style={{ marginTop: '48px' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '25px' }}>
          <h3 className="section-title" style={{ fontSize: '22px' }}>Connect With Me</h3>
        </div>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {(d.contactLinks || []).map(link => (
            <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="research-link-card" style={{ minWidth: '200px', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', color: link.color || 'var(--accent)' }}>{profileIcon(link.icon)}</div>
              <span style={{ fontWeight: '600', fontSize: '14px' }}>{link.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
