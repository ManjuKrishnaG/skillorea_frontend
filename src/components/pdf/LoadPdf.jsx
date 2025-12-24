import { useState, useEffect } from 'react';
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import 'pdfjs-dist/build/pdf.worker';
import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const PDFToImageViewer = ({ fileUrl }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPDF = async () => {
      try {
        setLoading(true);
        const pdf = await pdfjsLib.getDocument(fileUrl).promise;
        const imagePromises = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });
          
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          canvas.height = viewport.height;
          canvas.width = viewport.width;

          await page.render({
            canvasContext: context,
            viewport: viewport
          }).promise;

          imagePromises.push({
            original: canvas.toDataURL('image/png'),
            thumbnail: canvas.toDataURL('image/png', 0.1),
            originalAlt: `Page ${i}`,
            thumbnailAlt: `Page ${i} thumbnail`
          });
        }

        setImages(imagePromises);
      } catch (err) {
        setError('Failed to load PDF');
        console.error('PDF loading error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPDF();
  }, [fileUrl]);

  if (loading) return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p>Converting PDF to secure images...</p>
    </div>
  );

  if (error) return (
    <div className="error-message">
      <p>{error}</p>
      <button onClick={() => window.location.reload()}>Retry</button>
    </div>
  );

  return (
    <div className="pdf-image-viewer">
      <ImageGallery
        items={images}
        showPlayButton={false}
        showFullscreenButton={false}
        showThumbnails={images.length > 1}
        disableThumbnailScroll={true}
        onContextMenu={(e) => e.preventDefault()}
        renderItem={(item) => (
          <div className="image-gallery-image-container">
            <img
              src={item.original}
              alt={item.originalAlt}
              onContextMenu={(e) => e.preventDefault()}
              style={{ userSelect: 'none' }}
            />
            <div className="watermark">Confidential</div>
          </div>
        )}
      />
    </div>
  );
};

export default PDFToImageViewer;