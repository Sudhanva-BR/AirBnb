import './PhotoGrid.css'

function PhotoGrid({ photos, onShowAll, onPhotoClick }) {
  const heroPhotos = photos.slice(0, 5)

  return (
    <div className="photo-grid" id="photo-grid">
      <div className="photo-grid-inner">
        {/* Main large photo */}
        <div 
          className="photo-grid-main"
          onClick={() => onPhotoClick(0)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onPhotoClick(0)}
        >
          <img 
            src={heroPhotos[0]?.url} 
            alt={heroPhotos[0]?.caption || 'Property photo'} 
            className="photo-grid-img"
            loading="eager"
          />
        </div>

        {/* 4 smaller photos */}
        <div className="photo-grid-side">
          {heroPhotos.slice(1, 5).map((photo, idx) => (
            <div 
              className={`photo-grid-item photo-grid-item-${idx}`}
              key={photo.id}
              onClick={() => onPhotoClick(idx + 1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onPhotoClick(idx + 1)}
            >
              <img 
                src={photo.url} 
                alt={photo.caption || 'Property photo'} 
                className="photo-grid-img"
                loading="eager"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Show all photos button */}
      <button className="show-all-photos-btn" id="show-all-photos" onClick={onShowAll}>
        <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'16px', width:'16px', fill:'currentColor'}}>
          <path d="M3 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>
        </svg>
        Show all photos
      </button>
    </div>
  )
}

export default PhotoGrid
