import './ReservationCard.css'

function ReservationCard({ listing }) {
  return (
    <div className="reservation-card" id="reservation-card">
      {/* Promo Banner */}
      <div className="promo-banner">
        <div className="promo-left">
          <span className="promo-leaf">🍃</span>
          <div className="promo-text">
            <span>Get 10% off your next stay.</span>
            <a href="#" className="promo-link">Terms apply</a>
          </div>
        </div>
        <button className="promo-claim-btn">Claim</button>
      </div>

      <div className="reservation-card-inner">
        {/* Price */}
        <div className="reservation-price">
          <div className="price-display">
            <span className="price-current">{listing.price.currency}{listing.price.total.toLocaleString()}</span>
            <span className="price-per-night">for {listing.price.nights} nights</span>
          </div>
        </div>

        {/* Date Selection */}
        <div className="reservation-form">
          <div className="reservation-dates">
            <div className="date-field">
              <label className="date-label">CHECK-IN</label>
              <div className="date-value">{listing.checkIn}</div>
            </div>
            <div className="date-divider" />
            <div className="date-field">
              <label className="date-label">CHECKOUT</label>
              <div className="date-value">{listing.checkOut}</div>
            </div>
          </div>
          <div className="guest-field">
            <label className="date-label">GUESTS</label>
            <div className="guest-value">
              <span>2 guests</span>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{display:'block', fill:'none', height:'16px', width:'16px', stroke:'currentColor', strokeWidth:'4', overflow:'visible'}}>
                <path fill="none" d="M28 12 16.7 23.3a1 1 0 0 1-1.4 0L4 12"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Cancellation Notice */}
        <div className="cancellation-notice">
          {listing.cancellationPolicy}
        </div>

        {/* Reserve Button */}
        <button className="reserve-btn" id="reserve-btn">Reserve</button>
        <p className="reserve-note">You won't be charged yet</p>

        {/* Report */}
        <div className="report-listing">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{display:'block', height:'16px', width:'16px', fill:'currentColor'}}>
            <path d="M28 6H17V4a2 2 0 0 0-4 0v2H2v2h2v18a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V8h2V6zm-2 20H6V8h22v18z"/>
          </svg>
          <a href="#" className="report-link">Report this listing</a>
        </div>
      </div>
    </div>
  )
}

export default ReservationCard
