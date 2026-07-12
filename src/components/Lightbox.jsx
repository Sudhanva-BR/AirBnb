import { useEffect } from 'react'
import './Lightbox.css'

function Lightbox({ photos, currentIndex, onClose, onNavigate }) {
  const photo = photos[currentIndex]
  const total = photos.length

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') nextPhoto()
      if (e.key === 'ArrowLeft') prevPhoto()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex, onClose])

  const nextPhoto = () => {
    if (currentIndex < total - 1) onNavigate(currentIndex + 1)
  }

  const prevPhoto = () => {
    if (currentIndex > 0) onNavigate(currentIndex - 1)
  }

  return (
    <div className="lightbox-overlay" role="dialog" aria-modal="true">
      <div className="lightbox-header">
        <button className="lightbox-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'16px', width:'16px', stroke:'currentColor', strokeWidth:'3', overflow:'visible'}}>
            <path d="m6 6 20 20M26 6 6 26"/>
          </svg>
          Close
        </button>
        <div className="lightbox-counter">
          {currentIndex + 1} / {total}
        </div>
        <div className="lightbox-actions">
          {/* Share/Save icons can go here */}
        </div>
      </div>

      <div className="lightbox-content">
        <button 
          className="lightbox-nav-btn lightbox-prev" 
          onClick={prevPhoto}
          disabled={currentIndex === 0}
          aria-label="Previous photo"
        >
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'16px', width:'16px', stroke:'currentColor', strokeWidth:'4', overflow:'visible'}}>
            <g fill="none"><path d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4"/></g>
          </svg>
        </button>

        <div className="lightbox-image-container">
          <img 
            src={photo.url} 
            alt={photo.caption} 
            className="lightbox-image"
          />
        </div>

        <button 
          className="lightbox-nav-btn lightbox-next" 
          onClick={nextPhoto}
          disabled={currentIndex === total - 1}
          aria-label="Next photo"
        >
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'16px', width:'16px', stroke:'currentColor', strokeWidth:'4', overflow:'visible'}}>
            <g fill="none"><path d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28"/></g>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Lightbox
