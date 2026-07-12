import './Reviews.css'

function Reviews({ reviews, rating, reviewCount }) {
  // Mock data for the categories since it's hardcoded in the design
  const categories = [
    { label: 'Overall rating', type: 'bars', values: [5, 4, 3, 2, 1], percentages: [90, 5, 0, 0, 0] },
    { label: 'Cleanliness', value: '5.0', icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M26 4h-4V2a2 2 0 0 0-2-2H12a2 2 0 0 0-2 2v2H6a2 2 0 0 0-2 2v2h24V6a2 2 0 0 0-2-2zM12 2h8v2h-8V2zM4 10v18a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V10H4zm22 18H6V12h20v16z"/></svg>
    )},
    { label: 'Accuracy', value: '5.0', icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12zM22.29 10.29l-8.79 8.79-4.21-4.21-1.41 1.41 5.62 5.62 10.2-10.2z"/></svg>
    )},
    { label: 'Check-in', value: '5.0', icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M26 12h-2v-4a8 8 0 0 0-16 0v4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V14a2 2 0 0 0-2-2zm-16-4a6 6 0 0 1 12 0v4H10V8zm16 20H6V14h20v14zM16 18a3 3 0 0 0-1 5.83V26h2v-2.17A3 3 0 0 0 16 18z"/></svg>
    )},
    { label: 'Communication', value: '5.0', icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M26 2H6a4 4 0 0 0-4 4v16a4 4 0 0 0 4 4h4v6l7.33-6H26a4 4 0 0 0 4-4V6a4 4 0 0 0-4-4zM6 4h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-9.33L12 28v-4H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>
    )},
    { label: 'Location', value: '4.8', icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M25 4H7a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM15 26h-2V6h2v20zm10 0h-8V6h8v20zM7 26V6h4v20H7z"/></svg>
    )},
    { label: 'Value', value: '4.8', icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M26.4 12.8a2.5 2.5 0 0 0-1.8-1.7l-4.5-.6-2-4.1a2.5 2.5 0 0 0-4.5 0l-2 4.1-4.5.6a2.5 2.5 0 0 0-1.4 4.3l3.3 3.2-.8 4.5a2.5 2.5 0 0 0 3.6 2.6l4-2.1 4 2.1a2.5 2.5 0 0 0 3.6-2.6l-.8-4.5 3.3-3.2a2.5 2.5 0 0 0 .7-2.6zM22.5 17.5a1 1 0 0 0-.3 1l.8 4.5a.5.5 0 0 1-.7.5l-4-2.1a1 1 0 0 0-1 0l-4 2.1a.5.5 0 0 1-.7-.5l.8-4.5a1 1 0 0 0-.3-1L9.8 14.3a.5.5 0 0 1 .3-.9l4.5-.6a1 1 0 0 0 .8-.6l2-4.1a.5.5 0 0 1 .9 0l2 4.1a1 1 0 0 0 .8.6l4.5.6a.5.5 0 0 1 .3.9l-3.3 3.2z"/></svg>
    )}
  ];

  return (
    <div className="reviews-section" id="reviews">
      
      {/* Guest Favourite Hero */}
      <div className="guest-favourite-hero">
        <div className="hero-rating-container">
          <img src="https://a0.muscache.com/pictures/ec500a26-609d-440f-b5d0-9e5f92afd478.jpg" alt="Left wreath" className="wreath wreath-left" />
          <h2 className="hero-rating">{rating}</h2>
          <img src="https://a0.muscache.com/pictures/ec500a26-609d-440f-b5d0-9e5f92afd478.jpg" alt="Right wreath" className="wreath wreath-right" />
        </div>
        <div className="hero-title">Guest favourite</div>
        <div className="hero-subtitle">This home is a guest favourite based on ratings, reviews and reliability</div>
        <a href="#" className="hero-link">How reviews work</a>
      </div>

      {/* Category Breakdowns */}
      <div className="review-categories-breakdown">
        {categories.map((cat, idx) => (
          <div className="breakdown-col" key={idx}>
            <div className="breakdown-label">{cat.label}</div>
            {cat.type === 'bars' ? (
              <div className="overall-bars">
                {cat.values.map((val, i) => (
                  <div className="overall-row" key={val}>
                    <span>{val}</span>
                    <div className="overall-bar-bg">
                      <div className="overall-bar-fill" style={{width: `${cat.percentages[i]}%`}}></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="cat-value-row">
                <div className="cat-value">{cat.value}</div>
                <div className="cat-icon">{cat.icon}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Tags */}
      <div className="review-tags">
        <span className="review-tag"><span className="tag-emoji">🛋️</span> Comfort 6</span>
        <span className="review-tag"><span className="tag-emoji">🎯</span> Accuracy 5</span>
        <span className="review-tag"><span className="tag-emoji">🛁</span> Hot tub 5</span>
        <span className="review-tag"><span className="tag-emoji">🏠</span> Condition 4</span>
        <span className="review-tag"><span className="tag-emoji">🏨</span> Hospitality 8</span>
        <span className="review-tag"><span className="tag-emoji">🧹</span> Cleanliness 4</span>
        <span className="review-tag"><span className="tag-emoji">🏢</span> Amenities 2</span>
      </div>

      {/* Review Cards */}
      <div className="reviews-grid">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <div className="review-author">
              <img 
                src={review.avatar} 
                alt={review.author} 
                className="review-avatar"
                loading="lazy"
              />
              <div className="review-author-info">
                <div className="review-author-name">{review.author}</div>
                <div className="review-date">{review.date}</div>
              </div>
            </div>
            <div className="review-stars">
              {[...Array(review.rating)].map((_, i) => (
                <svg key={i} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'10px', width:'10px', fill:'currentColor'}}><path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 0 0-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 0 0 1.483 1.061L16 25.951l8.625 4.997a1 1 0 0 0 1.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 0 0-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 0 0-1.814 0z" fillRule="evenodd"/></svg>
              ))}
            </div>
            <p className="review-text">{review.text}</p>
          </div>
        ))}
      </div>

      <button className="show-reviews-btn">
        Show all {reviewCount} reviews
      </button>
    </div>
  )
}

export default Reviews
