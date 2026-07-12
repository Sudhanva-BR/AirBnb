import './Header.css'

function Header() {
  return (
    <header className="header" id="main-header">
      <div className="header-container">
        <a href="/" className="header-logo" aria-label="Airbnb homepage">
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg" alt="Airbnb" style={{ height: '32px' }} />
        </a>

        {/* Search Bar */}
        <div className="header-search" id="search-bar">
          <button className="search-field search-field-location">
            <span className="search-field-label">Anywhere</span>
          </button>
          <span className="search-divider" />
          <button className="search-field search-field-dates">
            <span className="search-field-label">Anytime</span>
          </button>
          <span className="search-divider" />
          <button className="search-field search-field-guests">
            <span className="search-field-label search-field-label-muted">Add guests</span>
          </button>
          <button className="search-btn" aria-label="Search">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'12px', width:'12px', stroke:'white', strokeWidth:'5.333', overflow:'visible'}}>
              <path fill="none" d="M13 24a11 11 0 1 0 0-22 11 11 0 0 0 0 22zm8-3 9 9"/>
            </svg>
          </button>
        </div>

        {/* User Menu */}
        <div className="header-right">
          <button className="airbnb-your-home" id="airbnb-your-home-btn">
            Become a host
          </button>
          <button className="globe-btn" aria-label="Choose a language and currency">
            <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'16px', width:'16px', fill:'currentColor'}}>
              <path d="m8.002.25a7.77 7.77 0 0 1 7.748 7.776 7.75 7.75 0 0 1-7.521 7.72l-.246.004a7.75 7.75 0 0 1-7.73-7.513L.25 7.992A7.75 7.75 0 0 1 8.002.25zm1.949 8.5H6.05c.076 2.046.736 3.956 1.862 5.468.06-.02.12-.032.18-.032.06 0 .12.013.18.032 1.126-1.512 1.786-3.422 1.862-5.468h.817zm5.272 0h-3.456c-.06 1.972-.63 3.823-1.588 5.392a6.26 6.26 0 0 0 5.044-5.392zm-11.988 0H1.778a6.26 6.26 0 0 0 5.044 5.392c-.958-1.569-1.529-3.42-1.587-5.392zm1.544-7.173L4.7 1.624A6.26 6.26 0 0 0 1.778 6.75h3.457c.06-1.891.586-3.67 1.544-5.173zm3.313-.72a10.19 10.19 0 0 0-1.862 5.393h3.724c-.076-1.966-.736-3.82-1.862-5.333a.52.52 0 0 0-.18-.031.52.52 0 0 0-.18.031l.36-.06zm3.312.72c.957 1.503 1.484 3.282 1.543 5.173h3.457a6.26 6.26 0 0 0-4.921-5.127l-.079-.046z"/>
            </svg>
          </button>
          <button className="user-menu-btn" id="user-menu-btn" aria-label="User menu">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', fill:'none', height:'16px', width:'16px', stroke:'currentColor', strokeWidth:'3', overflow:'visible'}}>
              <g fill="none"><path d="M2 16h28M2 24h28M2 8h28"/></g>
            </svg>
            <div className="user-avatar-placeholder">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'100%', width:'100%', fill:'#717171'}}>
                <path d="M16 .7C7.56.7.7 7.56.7 16S7.56 31.3 16 31.3 31.3 24.44 31.3 16 24.44.7 16 .7zm0 28c-4.02 0-7.6-1.88-9.93-4.81a12.43 12.43 0 0 1 6.45-4.4A6.5 6.5 0 0 1 9.5 14a6.5 6.5 0 0 1 13 0 6.51 6.51 0 0 1-3.02 5.5 12.42 12.42 0 0 1 6.45 4.4A12.67 12.67 0 0 1 16 28.7z"/>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
