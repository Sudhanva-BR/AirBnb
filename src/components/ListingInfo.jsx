import './ListingInfo.css'

function ListingInfo({ listing }) {
  return (
    <div className="listing-info" id="listing-info">
      <div className="listing-info-header">
        <div className="listing-info-text">
          <h2 className="listing-type">{listing.type}</h2>
          <div className="listing-specs">
            <span>{listing.guests} guests</span>
            <span className="spec-dot">·</span>
            <span>{listing.bedrooms} bedroom</span>
            <span className="spec-dot">·</span>
            <span>{listing.beds} bed</span>
            <span className="spec-dot">·</span>
            <span>{listing.bathrooms} bathroom</span>
          </div>
        </div>
        <div className="listing-rating-badge">
          <div className="rating-stars">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'14px', width:'14px', fill:'currentColor'}}>
              <path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 0 0-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 0 0 1.483 1.061L16 25.951l8.625 4.997a1 1 0 0 0 1.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 0 0-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 0 0-1.814 0z" fillRule="evenodd"/>
            </svg>
            <span className="rating-value">{listing.rating}</span>
          </div>
          <span className="rating-dot">·</span>
          <a href="#reviews" className="review-count">{listing.reviewCount} reviews</a>
        </div>
      </div>
    </div>
  )
}

export default ListingInfo
