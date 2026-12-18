import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

export default function PdfViewer({ source }) {
  const containerRef = useRef(null);
  const sentinelRef = useRef(null);
  const [numPages, setNumPages] = useState(0);
  const [visiblePages, setVisiblePages] = useState(2);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setNumPages(0);
    setVisiblePages(2);
    containerRef.current?.scrollTo(0, 0);
  }, [source]);

  useEffect(() => {
    if (!sentinelRef.current || !containerRef.current || visiblePages >= numPages ||
      typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisiblePages(count => Math.min(count + 2, numPages));
    }, { root: containerRef.current, rootMargin: '300px' });
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [visiblePages, numPages]);

  return (
    <div ref={containerRef} role="region" aria-label="PDF document" tabIndex={0}
      style={{ width: '100%', height: 'var(--pdf-viewer-height, min(600px, 70vh))', overflowY: 'auto', scrollbarGutter: 'stable' }}>
      <Document file={source} onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        loading={<p>Loading document…</p>} error={<p>Unable to display this document.</p>}>
        {width > 0 && Array.from({ length: Math.min(visiblePages, numPages) }, (_, i) => (
          <div key={i} style={{ marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
            <Page pageNumber={i + 1} width={width} />
          </div>
        ))}
        {visiblePages < numPages && <div ref={sentinelRef}>
          <button type="button" className="btn btn-outline"
            onClick={() => setVisiblePages(count => Math.min(count + 2, numPages))}>Load next pages</button>
        </div>}
      </Document>
    </div>
  );
}
