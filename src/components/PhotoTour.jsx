import { useEffect, useRef } from 'react'
import './PhotoTour.css'

function PhotoTour({ photos, categories, onClose, onPhotoClick }) {
  const containerRef = useRef(null)

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // Scroll to category
  const scrollToCategory = (category) => {
    const element = document.getElementById(`category-${category}`)
    if (element && containerRef.current) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Group photos by category
  const groupedPhotos = categories.reduce((acc, cat) => {
    acc[cat] = photos.filter(p => p.category === cat)
    return acc
  }, {})

  return (
    <div className="photo-tour-overlay" role="dialog" aria-modal="true">
      {/* Header */}
      <div className="photo-tour-header">
        <button 
          className="photo-tour-close" 
          onClick={onClose}
          aria-label="Close photo tour"
        >
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'16px', width:'16px', stroke:'currentColor', strokeWidth:'3', overflow:'visible'}}>
            <path d="m6 6 20 20M26 6 6 26"/>
          </svg>
        </button>
      </div>

      {/* Categories Nav */}
      <div className="photo-tour-nav">
        {categories.map((cat, idx) => {
          const catPhotos = groupedPhotos[cat]
          if (!catPhotos || catPhotos.length === 0) return null
          
          return (
            <button 
              key={cat}
              className="photo-tour-nav-item"
              onClick={() => scrollToCategory(cat)}
            >
              <img src={catPhotos[0].url} alt={cat} className="photo-tour-nav-thumb" />
              <span className="photo-tour-nav-label">{cat}</span>
            </button>
          )
        })}
      </div>

      {/* Photos Scroll Container */}
      <div className="photo-tour-content" ref={containerRef}>
        <div className="photo-tour-content-inner">
          {categories.map((cat) => {
            const catPhotos = groupedPhotos[cat]
            if (!catPhotos || catPhotos.length === 0) return null
            
            return (
              <div key={cat} className="photo-tour-section" id={`category-${cat}`}>
                <h2 className="photo-tour-section-title">{cat}</h2>
                <div className="photo-tour-grid">
                  {catPhotos.map((photo) => (
                    <div 
                      key={photo.id} 
                      className={`photo-tour-item ${photo.id === 1 ? 'large' : ''}`}
                      onClick={() => onPhotoClick(photos.findIndex(p => p.id === photo.id))}
                      role="button"
                      tabIndex={0}
                    >
                      <img src={photo.url} alt={photo.caption} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default PhotoTour
