import { useState, useEffect } from 'react'
import './StickyNav.css'

function StickyNav({ listing }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('Photos');

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky nav when we scroll past the main photo grid (roughly 600px)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Very simple scroll spy for active tab
      const scrollPos = window.scrollY;
      if (scrollPos < 1000) setActiveTab('Photos');
      else if (scrollPos < 1600) setActiveTab('Amenities');
      else if (scrollPos < 2400) setActiveTab('Reviews');
      else setActiveTab('Location');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  const tabs = [
    { label: 'Photos', id: 'photo-grid' },
    { label: 'Amenities', id: 'amenities' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Location', id: 'location' }
  ];

  return (
    <div className="sticky-nav">
      <div className="sticky-nav-container">
        <div className="sticky-nav-tabs">
          {tabs.map(tab => (
            <a 
              key={tab.label} 
              href={`#${tab.id}`}
              className={`sticky-nav-tab ${activeTab === tab.label ? 'active' : ''}`}
            >
              {tab.label}
            </a>
          ))}
        </div>
        
        <div className="sticky-nav-booking">
          <div className="sticky-nav-price-info">
            <div className="sticky-nav-price">
              <span className="price-val">{listing.price.currency}{listing.price.total.toLocaleString()}</span>
              <span className="price-label"> for {listing.price.nights} nights</span>
            </div>
            <div className="sticky-nav-rating">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'10px', width:'10px', fill:'currentColor'}}>
                <path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 0 0-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 0 0 1.483 1.061L16 25.951l8.625 4.997a1 1 0 0 0 1.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 0 0-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 0 0-1.814 0z" fillRule="evenodd"/>
              </svg>
              <span>{listing.rating}</span>
              <span className="rating-dot">·</span>
              <span className="rating-reviews">{listing.reviewCount} reviews</span>
            </div>
          </div>
          <button className="sticky-nav-reserve">Reserve</button>
        </div>
      </div>
    </div>
  )
}

export default StickyNav
