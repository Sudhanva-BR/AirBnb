import './MoreStays.css'

function MoreStays({ stays }) {
  if (!stays || stays.length === 0) return null;

  return (
    <div className="more-stays-section">
      <div className="more-stays-header">
        <h2 className="more-stays-title">More stays nearby</h2>
        <div className="more-stays-nav">
          <span className="more-stays-page">1 / 2</span>
          <button className="nav-btn prev-btn" aria-label="Previous">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'12px', width:'12px', stroke:'currentColor', strokeWidth:'4', overflow:'visible'}}>
              <g fill="none"><path d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4"/></g>
            </svg>
          </button>
          <button className="nav-btn next-btn" aria-label="Next">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'12px', width:'12px', stroke:'currentColor', strokeWidth:'4', overflow:'visible'}}>
              <g fill="none"><path d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28"/></g>
            </svg>
          </button>
        </div>
      </div>

      <div className="more-stays-grid">
        {stays.map(stay => (
          <div key={stay.id} className="stay-card">
            <div className="stay-image-container">
              <img src={stay.image} alt={stay.title} className="stay-image" loading="lazy" />
              <button className="favorite-btn" aria-label="Add to favorites">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'rgba(0, 0, 0, 0.5)', height:'24px', width:'24px', stroke:'#fff', strokeWidth:'2', overflow:'visible'}}>
                  <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"/>
                </svg>
              </button>
            </div>
            <div className="stay-info">
              <div className="stay-rating">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'12px', width:'12px', fill:'currentColor'}}>
                  <path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 0 0-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 0 0 1.483 1.061L16 25.951l8.625 4.997a1 1 0 0 0 1.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 0 0-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 0 0-1.814 0z" fillRule="evenodd"/>
                </svg>
                <span>{stay.rating}</span>
              </div>
              <h3 className="stay-title">{stay.title}</h3>
              <div className="stay-price">
                <span className="price-bold">₹{stay.price}</span> night
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MoreStays
