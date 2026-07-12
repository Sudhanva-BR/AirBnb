import './Amenities.css'

const amenityIcons = {
  pool: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M24 26c.99 0 1.95.35 2.67 1 .3.29.71.47 1.15.5H28v2h-.18a3.01 3.01 0 0 1-1.82-.88 1.91 1.91 0 0 0-2.7-.12l-.12.12a3.01 3.01 0 0 1-2 .88 3.01 3.01 0 0 1-2-.88 1.91 1.91 0 0 0-2.7-.12l-.12.12a3.01 3.01 0 0 1-2 .88 3.01 3.01 0 0 1-2-.88 1.91 1.91 0 0 0-2.7-.12l-.12.12a3.01 3.01 0 0 1-2 .88 3.01 3.01 0 0 1-2-.88 1.91 1.91 0 0 0-1.33-.5 1.94 1.94 0 0 0-1.37.5 3.01 3.01 0 0 1-1.82.88H4v-2h.18c.44-.03.85-.21 1.15-.5a3.01 3.01 0 0 1 2-.88c.76 0 1.5.31 2 .88.37.36.86.56 1.37.5a1.91 1.91 0 0 0 1.33-.5A3.01 3.01 0 0 1 14 26c.76 0 1.5.31 2 .88.37.36.86.56 1.37.5a1.91 1.91 0 0 0 1.33-.5A3.01 3.01 0 0 1 20.67 26c.76 0 1.5.31 2 .88.37.36.86.56 1.37.5a1.91 1.91 0 0 0 1.33-.5c.5-.47 1.17-.75 1.87-.84zM24 20c.99 0 1.95.35 2.67 1 .3.29.71.47 1.15.5H28v2h-.18a3.01 3.01 0 0 1-1.82-.88 1.91 1.91 0 0 0-2.7-.12l-.12.12a3.01 3.01 0 0 1-2 .88 3.01 3.01 0 0 1-2-.88 1.91 1.91 0 0 0-2.7-.12l-.12.12a3.01 3.01 0 0 1-2 .88 3.01 3.01 0 0 1-2-.88 1.91 1.91 0 0 0-2.7-.12l-.12.12a3.01 3.01 0 0 1-2 .88 3.01 3.01 0 0 1-2-.88 1.91 1.91 0 0 0-1.33-.5 1.94 1.94 0 0 0-1.37.5 3.01 3.01 0 0 1-1.82.88H4v-2h.18c.44-.03.85-.21 1.15-.5a3.01 3.01 0 0 1 2-.88c.76 0 1.5.31 2 .88.37.36.86.56 1.37.5a1.91 1.91 0 0 0 1.33-.5A3.01 3.01 0 0 1 14 20c.76 0 1.5.31 2 .88.37.36.86.56 1.37.5a1.91 1.91 0 0 0 1.33-.5A3.01 3.01 0 0 1 20.67 20c.76 0 1.5.31 2 .88.37.36.86.56 1.37.5a1.91 1.91 0 0 0 1.33-.5c.5-.47 1.17-.75 1.87-.84zM16 2a5 5 0 0 1 5 5v9H11V7a5 5 0 0 1 5-5zm3 7h-6v7h6V9zm-3-5a3 3 0 0 0-3 3v1h6V7a3 3 0 0 0-3-3z"/>
    </svg>
  ),
  kitchen: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M26 1a5 5 0 0 1 5 5c0 6.39-1.6 13.19-4 14.7V31h-2V20.7c-2.36-1.48-3.94-8.07-4-14.36V6a5 5 0 0 1 5-5zm-9 0v18.12c2.32.55 4 3 4 5.88 0 3.27-2.18 6-5 6h-2c-2.82 0-5-2.73-5-6 0-2.87 1.68-5.33 4-5.88V1zM14 21.06c-1.68.65-3 2.53-3 4.94 0 2.07 1.35 4 3 4h2c1.65 0 3-1.93 3-4 0-2.41-1.32-4.29-3-4.94V21h-2zM26 3a3 3 0 0 0-3 3l.01.3C23.17 12.63 24.66 18 26 19.08 27.3 18.04 28.77 12.88 29 6.49L29 6a3 3 0 0 0-3-3zM9 1v30H7V1z"/>
    </svg>
  ),
  wifi: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M16 20.33a3.67 3.67 0 1 1 0 7.34 3.67 3.67 0 0 1 0-7.34zm0 2a1.67 1.67 0 1 0 0 3.34 1.67 1.67 0 0 0 0-3.34zM16 15a9 9 0 0 1 8.04 4.96l-1.51 1.51a7 7 0 0 0-13.06 0l-1.51-1.51A9 9 0 0 1 16 15zm0-5.33c4.98 0 9.44 2.2 12.47 5.68l-1.49 1.49C24.4 13.9 20.4 11.67 16 11.67c-4.4 0-8.4 2.23-10.98 5.17l-1.49-1.49A16.28 16.28 0 0 1 16 9.67zm0-5.34A21.65 21.65 0 0 1 31.48 10l-1.44 1.44A19.65 19.65 0 0 0 16 6.33 19.65 19.65 0 0 0 1.96 11.44L.52 10A21.65 21.65 0 0 1 16 4.33z"/>
    </svg>
  ),
  workspace: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M26 2a1 1 0 0 1 .92.61L27 2.82V11h2v2h-2v16a1 1 0 0 1-.82.98L26 30H6a1 1 0 0 1-.98-.82L5 29V13H3v-2h2V2.82a1 1 0 0 1 .72-.97l.1-.03A1 1 0 0 1 6 2h20zm-1 11H7v15h18V13zm1-9H7v7h19V4z"/>
    </svg>
  ),
  parking: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M26 19a1 1 0 0 1 .92.61L27 19.82V29h-2v-2H7v2H5V19.82a1 1 0 0 1 .72-.97l.1-.03A1 1 0 0 1 6 19h20zm-1 2H7v4h18v-4zM10 22a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm12 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM25 3a2 2 0 0 1 2 1.85V15H5V5a2 2 0 0 1 1.85-2H7zm0 2H7v8h18V5z"/>
    </svg>
  ),
  ac: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M17 1v4.03l4.03-2.32 1 1.73L17 7.34v6.93l6-3.47V5h2v4.65l3.49-2.02 1 1.74L26 11.38l4.03 2.33-1 1.73-5.03-2.9-6 3.46 6 3.47 5.03-2.9 1 1.72L26 20.62l3.49 2.01-1 1.74L26 22.35V27h-2v-5.8l-6-3.47v6.93l5.03 2.9-1 1.73L17 26.97V31h-2v-4.03l-4.03 2.32-1-1.73 5.03-2.9v-6.93l-6 3.47V27H7v-4.65l-3.49 2.02-1-1.74L6 20.62l-4.03-2.33 1-1.73 5.03 2.9 6-3.46-6-3.47-5.03 2.9-1-1.72L6 11.38 2.51 9.37l1-1.74L7 9.65V5h2v5.8l6 3.47V7.34L9.97 4.44l1-1.73L15 5.03V1z"/>
    </svg>
  ),
  tv: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M28 4a2 2 0 0 1 2 1.85V22a2 2 0 0 1-1.85 2H17v4h4v2H11v-2h4v-4H4a2 2 0 0 1-2-1.85V6a2 2 0 0 1 1.85-2H4zM28 6H4v16h24z"/>
    </svg>
  ),
  washer: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M26 1a5 5 0 0 1 5 4.78V26a5 5 0 0 1-4.78 5H6a5 5 0 0 1-5-4.78V6a5 5 0 0 1 4.78-5H6zm0 2H6a3 3 0 0 0-3 2.82V26a3 3 0 0 0 2.82 3H26a3 3 0 0 0 3-2.82V6a3 3 0 0 0-2.82-3H26zM16 11a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm-2.39 2.84c.36-.24.83-.2 1.13.07l.1.11 2.33 3.3.46-.26a4 4 0 0 0 .98-.85l.15-.21a1.01 1.01 0 0 1 1.52-.13l.08.09c.32.4.26.98-.12 1.3a6.02 6.02 0 0 1-1.6 1.1l-.34.16.36.52a1.01 1.01 0 0 1-.2 1.38l-.1.07a.88.88 0 0 1-1.13-.07l-.1-.11-2.33-3.3-.45.26a4 4 0 0 0-.99.85l-.15.21a1.01 1.01 0 0 1-1.52.13l-.08-.09a1.01 1.01 0 0 1 .12-1.3 6.02 6.02 0 0 1 1.6-1.1l.34-.16-.36-.52a1.01 1.01 0 0 1 .2-1.38zM8 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
    </svg>
  ),
  fan: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M17 1v4.03l4.03-2.32 1 1.73L17 7.34v6.93l6-3.47V5h2v4.65l3.49-2.02 1 1.74L26 11.38l4.03 2.33-1 1.73-5.03-2.9-6 3.46 6 3.47 5.03-2.9 1 1.72L26 20.62l3.49 2.01-1 1.74L26 22.35V27h-2v-5.8l-6-3.47v6.93l5.03 2.9-1 1.73L17 26.97V31h-2v-4.03l-4.03 2.32-1-1.73 5.03-2.9v-6.93l-6 3.47V27H7v-4.65l-3.49 2.02-1-1.74L6 20.62l-4.03-2.33 1-1.73 5.03 2.9 6-3.46-6-3.47-5.03 2.9-1-1.72L6 11.38 2.51 9.37l1-1.74L7 9.65V5h2v5.8l6 3.47V7.34L9.97 4.44l1-1.73L15 5.03V1z"/>
    </svg>
  ),
  hottub: (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
      <path d="M9.5 2c.68 0 1.3.25 1.77.66l.13.13.42.45a2.5 2.5 0 0 0 1.7.76H13.91l.18-.01h.42a2.5 2.5 0 0 0 .58-.07 4.5 4.5 0 0 1 3.4.88l.19.15.42.39a2.5 2.5 0 0 0 1.61.66l.2.01h.59a4.5 4.5 0 0 1 3.4 1.52l.18.2.3.4A2.5 2.5 0 0 0 27.28 9H28v2h-.72a4.5 4.5 0 0 1-3.4-1.52l-.18-.2-.3-.4a2.5 2.5 0 0 0-1.9-1.01V15H30v2H2v-2h5.5V8a2.5 2.5 0 0 0-1.83.89l-.14.17-.3.4A4.5 4.5 0 0 1 1.82 11H1V9h.82a2.5 2.5 0 0 0 1.94-1.04l.12-.17.3-.4A4.5 4.5 0 0 1 7.44 5.9l.24-.04.23-.02L9.5 6a4.5 4.5 0 0 1-3.17-1.27l-.18-.2-.42-.45A2.5 2.5 0 0 0 4.09 3.3L3.91 3.26 3.5 3.24 3 3V1h.5a4.5 4.5 0 0 1 3.17 1.27l.18.2.42.45a2.5 2.5 0 0 0 1.64.76l.18.01.41.01zM4 19v6.17a3 3 0 0 0 2.82 3H25.18a3 3 0 0 0 2.99-2.82L28.18 19h2v6.17a5 5 0 0 1-4.78 5H6.82a5 5 0 0 1-5-4.78V19zM19.5 8h-7v7h7z"/>
    </svg>
  )
}

function Amenities({ amenities, showAll, onToggle }) {
  const displayAmenities = showAll ? amenities : amenities.slice(0, 10)

  return (
    <div className="amenities-section" id="amenities">
      <h2 className="amenities-title">What this place offers</h2>
      <div className="amenities-grid">
        {displayAmenities.map((amenity, idx) => (
          <div className="amenity-item" key={idx}>
            <span className="amenity-icon">
              {amenityIcons[amenity.icon] || (
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
                  <path d="M16 2a14 14 0 1 1 0 28 14 14 0 0 1 0-28zm0 2a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm1 5v8h7v2h-9V9z"/>
                </svg>
              )}
            </span>
            <span className="amenity-name">{amenity.name}</span>
          </div>
        ))}
      </div>
      {amenities.length > 10 && (
        <button className="show-amenities-btn" onClick={onToggle}>
          {showAll ? 'Show less' : `Show all ${amenities.length} amenities`}
        </button>
      )}
    </div>
  )
}

export default Amenities
