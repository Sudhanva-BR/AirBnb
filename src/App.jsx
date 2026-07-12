import { useState } from 'react'
import Header from './components/Header'
import PhotoGrid from './components/PhotoGrid'
import ListingInfo from './components/ListingInfo'
import HostInfo from './components/HostInfo'
import Amenities from './components/Amenities'
import Reviews from './components/Reviews'
import ReservationCard from './components/ReservationCard'
import LocationMap from './components/LocationMap'
import Footer from './components/Footer'
import PhotoTour from './components/PhotoTour'
import Lightbox from './components/Lightbox'
import ThingsToKnow from './components/ThingsToKnow'
import MoreStays from './components/MoreStays'
import StickyNav from './components/StickyNav'
import { listingData } from './data/listingData'
import './App.css'

function App() {
  const [showPhotoTour, setShowPhotoTour] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [showAllAmenities, setShowAllAmenities] = useState(false)

  const openPhotoTour = () => {
    setShowPhotoTour(true)
    document.body.style.overflow = 'hidden'
  }

  const closePhotoTour = () => {
    setShowPhotoTour(false)
    document.body.style.overflow = ''
  }

  const openLightbox = (index) => {
    setLightboxIndex(index)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
    if (!showPhotoTour) {
      document.body.style.overflow = ''
    }
  }

  return (
    <div className="app">
      <StickyNav listing={listingData} />
      <Header />
      
      <main className="main-content">
        <div className="listing-container">
          {/* Title Section */}
          <div className="listing-title-section">
            <h1 className="listing-title">{listingData.title}</h1>
            <div className="listing-title-actions">
              <button className="action-btn" id="share-btn">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'16px', width:'16px', stroke:'currentColor', strokeWidth:'2', overflow:'visible'}}>
                  <path d="M27 18v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9M16 3v23M6 13l10-10 10 10"/>
                </svg>
                <span>Share</span>
              </button>
              <button className="action-btn" id="save-btn">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'16px', width:'16px', stroke:'currentColor', strokeWidth:'2', overflow:'visible'}}>
                  <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"/>
                </svg>
                <span>Save</span>
              </button>
            </div>
          </div>

          {/* Photo Grid */}
          <PhotoGrid 
            photos={listingData.photos} 
            onShowAll={openPhotoTour}
            onPhotoClick={(index) => openLightbox(index)}
          />

          {/* Main Content + Sidebar */}
          <div className="listing-body">
            <div className="listing-main">
              <ListingInfo listing={listingData} />
              
              <div className="section-divider" />
              
              <HostInfo host={listingData.host} isSuperhost={listingData.isSuperhost} />
              
              <div className="section-divider" />
              
              {/* Highlights */}
              <div className="highlights-section">
                {listingData.highlights.map((highlight, idx) => (
                  <div className="highlight-item" key={idx}>
                    <div className="highlight-icon">
                      {highlight.icon === 'self-checkin' && (
                        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M24.33 1.67a2 2 0 0 1 2 1.85v24.81h-3.2l-.67-.55a7.22 7.22 0 0 0-.58-.42l-.31-.19a7.5 7.5 0 0 0-10.09 2.49l-.18.3-.04.08h-3.6V3.67a2 2 0 0 1 1.85-2h.15zm-4.6 18.61a9.5 9.5 0 0 1 3.6 2.52V3.67H9.67v22.48A9.42 9.42 0 0 1 13 24.33a9.5 9.5 0 0 1 6.73-4.05zM21 7a1 1 0 1 1 0 2h-8a1 1 0 0 1 0-2z"/></svg>
                      )}
                      {highlight.icon === 'superhost' && (
                        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M16 1c2.7 0 5.42.58 7.9 1.73l.55.27.24.14a2 2 0 0 1 .98 1.49l.02.19.01.18v8.1a14.93 14.93 0 0 1-7.72 13.07l-.91.48-.59.27-.37.15-.52.18-.52-.18-.37-.15-.58-.27-.92-.49A14.93 14.93 0 0 1 5.3 13.27V5a2 2 0 0 1 .82-1.62l.17-.11.24-.14.55-.27A18.6 18.6 0 0 1 16 1zm6.47 10.67H9.53c.18 3.6 1.88 6.94 4.73 9.18l.46.35.52.37.41.27.35.22.35-.22.41-.27.52-.37.46-.36a15.33 15.33 0 0 0 4.7-8.76zM16 3a16.6 16.6 0 0 0-6.88 1.5l-.6.3-.22.12V9.67h15.4V4.92l-.22-.13-.6-.29A16.6 16.6 0 0 0 16 3z"/></svg>
                      )}
                      {highlight.icon === 'location' && (
                        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M16 0a12 12 0 0 1 12 12c0 6.34-3.81 12.75-11.35 19.26l-.65.56-.65-.56C7.81 24.75 4 18.34 4 12A12 12 0 0 1 16 0zm0 2a10 10 0 0 0-10 10c0 5.49 3.24 11.22 10 17.18 6.76-5.96 10-11.69 10-17.18A10 10 0 0 0 16 2zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
                      )}
                      {highlight.icon === 'outdoor' && (
                        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M16 3a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm0 24a11 11 0 1 1 0-22 11 11 0 0 1 0 22zm5.5-12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>
                      )}
                      {highlight.icon === 'cool' && (
                        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}><path d="M22 6a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4h12zm0 2H10a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM16 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>
                      )}
                    </div>
                    <div className="highlight-content">
                      <div className="highlight-title">{highlight.title}</div>
                      <div className="highlight-description">{highlight.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="section-divider" />

              {/* Translation Notice */}
              <div className="translation-notice" style={{backgroundColor:'#f7f7f7', padding:'16px', borderRadius:'8px', marginBottom:'24px'}}>
                <span style={{fontSize:'16px', color:'#222'}}>Some info has been automatically translated. </span>
                <button style={{background:'none', border:'none', textDecoration:'underline', fontWeight:'600', cursor:'pointer', fontSize:'16px'}}>Show original</button>
              </div>

              {/* Description */}
              <div className="description-section">
                <div className="description-text">
                  {listingData.description.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <button className="show-more-btn">
                  Show more
                  <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{height:'12px', width:'12px', fill:'currentColor', marginLeft:'4px'}}><path d="m4.29 5.47a.75.75 0 0 0-1.06 1.06l5.47 5.47 5.47-5.47a.75.75 0 1 0-1.06-1.06l-4.41 4.41z" fillRule="evenodd"/></svg>
                </button>
              </div>

              <div className="section-divider" />

              {/* Sleeping Arrangements */}
              <div className="sleeping-arrangements">
                <h2 style={{fontSize:'22px', fontWeight:'600', marginBottom:'24px'}}>Where you'll sleep</h2>
                <div style={{display:'flex', gap:'16px', overflowX:'auto'}}>
                  {listingData.sleepingArrangements.map((room, i) => (
                    <div key={i} style={{width:'320px', flexShrink:0}}>
                      <img src={room.image} alt={room.name} style={{width:'100%', height:'213px', objectFit:'cover', borderRadius:'8px', marginBottom:'16px'}} />
                      <div style={{fontWeight:'600', fontSize:'16px'}}>{room.name}</div>
                      <div style={{color:'#717171', fontSize:'14px'}}>{room.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section-divider" />

              {/* Amenities */}
              <Amenities 
                amenities={listingData.amenities} 
                showAll={showAllAmenities}
                onToggle={() => setShowAllAmenities(!showAllAmenities)}
              />
            </div>

            <div className="listing-sidebar">
              <ReservationCard listing={listingData} />
            </div>
          </div>
          
          <div className="section-divider" />

          {/* Reviews */}
          <Reviews 
            reviews={listingData.reviews} 
            rating={listingData.rating} 
            reviewCount={listingData.reviewCount}
          />

          <div className="section-divider" />

          {/* Location */}
          <LocationMap location={listingData.location} />
          
          <ThingsToKnow data={listingData.thingsToKnow} />
          
          <MoreStays stays={listingData.moreStays} />
        </div>
      </main>

      <Footer />

      {/* Overlays */}
      {showPhotoTour && (
        <PhotoTour 
          photos={listingData.photos}
          categories={listingData.categories}
          onClose={closePhotoTour}
          onPhotoClick={openLightbox}
        />
      )}

      {lightboxIndex !== null && (
        <Lightbox
          photos={listingData.photos}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  )
}

export default App
