'use client';
import { useState, useEffect } from 'react';
import { useData, sectionHeading } from './DataProvider';
import { resolveImageUrl, resolvePdfDownloadUrl, resolvePdfViewUrl } from '@/lib/data';

export default function RecentNews() {
  const d = useData();
  const news = d.recentNews || [];
  const [selectedNews, setSelectedNews] = useState(null);

  // Close modal on Escape key & lock body scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedNews(null);
    };
    if (selectedNews) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedNews]);

  return (
    <section className="section section-alt">
      <div className="section-title-wrapper">
        <span className="section-bg-text">NEWS</span>
        <h2 className="section-title">{sectionHeading(d, 'recentNews', 'Recent News')}</h2>
      </div>

      {news.length === 0 ? (
        <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>No news yet. Stay tuned!</div>
      ) : (
        <div className="news-list">
          {news.map((n) => {
            const imgSrc = n.image ? resolveImageUrl(n.image) : null;
            const hasPdf = !!(n.pdf && n.pdf.trim());
            return (
              <article
                className="news-item news-item-clickable"
                key={n.id}
                onClick={() => setSelectedNews(n)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') setSelectedNews(n); }}
              >
                {imgSrc && (
                  <div className="news-item-image">
                    <img src={imgSrc} alt={n.title} loading="lazy" />
                    <div className="news-image-overlay">
                      <span className="news-zoom-badge">🔍 Click to View</span>
                    </div>
                  </div>
                )}
                <div className="news-item-content">
                  <h4>{n.title}</h4>
                  {n.description && <p>{n.description}</p>}
                  <span className="news-view-link">
                    {hasPdf ? 'View Full News, Image & PDF →' : 'View Full News & Image →'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Large View Modal */}
      {selectedNews && (
        <div className="lightbox-overlay" onClick={() => setSelectedNews(null)}>
          <button
            className="lightbox-btn lightbox-close"
            onClick={() => setSelectedNews(null)}
            aria-label="Close"
          >
            ✕
          </button>
          <div
            className="news-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedNews.image && (
              <div className="news-modal-image-wrapper">
                <img
                  src={resolveImageUrl(selectedNews.image)}
                  alt={selectedNews.title}
                  className="news-modal-image"
                />
                <a
                  href={resolveImageUrl(selectedNews.image)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-modal-external-link"
                >
                  Open original image in new tab ↗
                </a>
              </div>
            )}
            <div className="news-modal-body">
              <h3 className="news-modal-title">{selectedNews.title}</h3>
              {selectedNews.description && (
                <div className="news-modal-desc">
                  {selectedNews.description}
                </div>
              )}
              {selectedNews.pdf && selectedNews.pdf.trim() && (
                <div className="news-modal-actions">
                  <a
                    href={resolvePdfDownloadUrl(selectedNews.pdf)}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="btn-primary news-pdf-btn"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download Full Paper PDF
                  </a>
                  <a
                    href={resolvePdfViewUrl(selectedNews.pdf)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-doc-view"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    View PDF →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
