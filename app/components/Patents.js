'use client';
import { useState } from 'react';
import { useData, sectionHeading } from './DataProvider';
import FileViewer from './FileViewer';

const DocIcon = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const ImageIcon = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);

export default function Patents() {
  const d = useData();
  const [viewing, setViewing] = useState(null);

  const renderDocButtons = (item) => {
    const pdf = item.pdf?.trim();
    const image = item.image?.trim();
    if (!pdf && !image) return null;

    return (
      <div className="doc-btn-row">
        {pdf && (
          <button
            type="button"
            className="btn-doc-view"
            onClick={() => setViewing({ file: pdf, title: item.title, type: 'pdf' })}
          >
            {DocIcon}
            View PDF →
          </button>
        )}
        {image && (
          <button
            type="button"
            className="btn-doc-view"
            onClick={() => setViewing({ file: image, title: item.title, type: 'image' })}
          >
            {ImageIcon}
            View Image →
          </button>
        )}
      </div>
    );
  };

  return (
    <section className="section section-white">
      <div className="section-title-wrapper">
        <span className="section-bg-text">INTELLECTUAL PROPERTY</span>
        <h2 className="section-title">{sectionHeading(d, 'patents', 'Patents & Copyrights')}</h2>
      </div>

      {/* Patents */}
      <div style={{ marginBottom: '50px' }}>
        <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '20px', color: 'var(--text-dark)' }}>
          Patents ({d.patents.length})
        </h3>
        <div className="ip-grid">
          {d.patents.map(pat => (
            <div className="ip-card" key={pat.id}>
              <h4>{pat.title}</h4>
              <div className="ip-number">Application No: {pat.number} ({pat.year})</div>
              <div>
                <span className="ip-status">{pat.status}</span>
              </div>
              {renderDocButtons(pat)}
            </div>
          ))}
        </div>
      </div>

      {/* Copyrights */}
      <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '20px', color: 'var(--text-dark)' }}>
        Copyrights ({d.copyrights.length})
      </h3>
      <div className="ip-grid">
        {d.copyrights.map(cr => (
          <div className="ip-card" key={cr.id}>
            <h4>{cr.title}</h4>
            <div className="ip-number">Reg. No: {cr.regNo} — {cr.date}</div>
            {renderDocButtons(cr)}
          </div>
        ))}
      </div>

      {viewing && (
        <FileViewer
          file={viewing.file}
          title={viewing.title}
          type={viewing.type}
          onClose={() => setViewing(null)}
        />
      )}
    </section>
  );
}
