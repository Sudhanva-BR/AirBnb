import './LocationMap.css'

function LocationMap({ location }) {
  return (
    <div className="location-section" id="location">
      <h2 className="location-title">Where you'll be</h2>
      <div className="location-subtitle">{location}</div>
      <div className="map-container">
        {/* Placeholder for map - in a real app this would be a Google Maps or Mapbox component */}
        <div className="map-placeholder">
          <div className="map-pin">
            <div className="map-pin-inner">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'16px', width:'16px', fill:'currentColor'}}>
                <path d="M16 0c8.84 0 16 7.16 16 16s-7.16 16-16 16S0 24.84 0 16 7.16 0 16 0zm0 24c4.42 0 8-3.58 8-8s-3.58-8-8-8-8 3.58-8 8 3.58 8 8 8z" fillRule="evenodd"/>
              </svg>
            </div>
          </div>
          <div className="map-background-grid"></div>
        </div>
      </div>
      <div className="location-description">
        <h3 className="location-subhead">{location.split(',')[0]}</h3>
        <p>A vibrant neighborhood with easy access to beaches, restaurants, and nightlife while maintaining a peaceful atmosphere.</p>
        <button className="show-more-btn">
          Show more
          <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{height:'12px', width:'12px', fill:'currentColor', marginLeft:'4px'}}><path d="m4.29 5.47a.75.75 0 0 0-1.06 1.06l5.47 5.47 5.47-5.47a.75.75 0 1 0-1.06-1.06l-4.41 4.41z" fillRule="evenodd"/></svg>
        </button>
      </div>
    </div>
  )
}

export default LocationMap
