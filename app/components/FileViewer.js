'use client';
import { useEffect } from 'react';
import { extractDriveId, resolveImageUrl, resolvePdfDownloadUrl } from '@/lib/data';

// Opens a certificate / document (PDF or image) in a lightbox
export default function FileViewer({ file, title, type, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const cleanFile = typeof file === 'string' ? file.trim() : (file || '');
  const driveId = extractDriveId(cleanFile);
  const isPdfExt = /\.pdf(\?|#|$)/i.test(cleanFile);
  const isImageExt = /\.(png|jpe?g|gif|webp|bmp|svg)(\?|#|$)/i.test(cleanFile);

  const showAsImage = type === 'image' || (!isPdfExt && isImageExt);
  const showAsPdf = !showAsImage && (type === 'pdf' || !!driveId || isPdfExt);

  const embedSrc = showAsImage
    ? resolveImageUrl(cleanFile)
    : driveId
      ? `https://drive.google.com/file/d/${driveId}/preview`
      : encodeURI(cleanFile);

  const openSrc = driveId
    ? `https://drive.google.com/file/d/${driveId}/view`
    : encodeURI(cleanFile);

  const downloadSrc = resolvePdfDownloadUrl(cleanFile);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Close">✕</button>
      <div className="file-viewer" onClick={(e) => e.stopPropagation()}>
        {showAsPdf ? (
          <iframe src={embedSrc} title={title} className="file-viewer-frame" allow="autoplay" />
        ) : (
          <img src={embedSrc} alt={title} className="file-viewer-img" />
        )}
        <div className="lightbox-caption">
          <div>{title}</div>
          <div className="file-viewer-actions">
            <a href={openSrc} target="_blank" rel="noopener noreferrer" className="file-viewer-open">
              Open in new tab ↗
            </a>
            {showAsPdf && (
              <a href={downloadSrc} target="_blank" rel="noopener noreferrer" download className="file-viewer-download">
                ↓ Download PDF
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
