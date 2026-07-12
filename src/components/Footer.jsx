import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer-container">
        <div className="footer-links">
          <div className="footer-column">
            <h3>Support</h3>
            <ul>
              <li><a href="#">Help Centre</a></li>
              <li><a href="#">AirCover</a></li>
              <li><a href="#">Anti-discrimination</a></li>
              <li><a href="#">Disability support</a></li>
              <li><a href="#">Cancellation options</a></li>
              <li><a href="#">Report neighbourhood concern</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Hosting</h3>
            <ul>
              <li><a href="#">Airbnb your home</a></li>
              <li><a href="#">AirCover for Hosts</a></li>
              <li><a href="#">Hosting resources</a></li>
              <li><a href="#">Community forum</a></li>
              <li><a href="#">Hosting responsibly</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Airbnb</h3>
            <ul>
              <li><a href="#">Newsroom</a></li>
              <li><a href="#">New features</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Investors</a></li>
              <li><a href="#">Airbnb.org emergency stays</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span>© 2026 Airbnb, Inc.</span>
            <span className="footer-dot">·</span>
            <a href="#">Privacy</a>
            <span className="footer-dot">·</span>
            <a href="#">Terms</a>
            <span className="footer-dot">·</span>
            <a href="#">Sitemap</a>
            <span className="footer-dot">·</span>
            <a href="#">Company details</a>
          </div>
          
          <div className="footer-bottom-right">
            <button className="footer-lang-btn">
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'16px', width:'16px', fill:'currentColor'}}>
                <path d="m8.002.25a7.77 7.77 0 0 1 7.748 7.776 7.75 7.75 0 0 1-7.521 7.72l-.246.004a7.75 7.75 0 0 1-7.73-7.513L.25 7.992A7.75 7.75 0 0 1 8.002.25zm1.949 8.5H6.05c.076 2.046.736 3.956 1.862 5.468.06-.02.12-.032.18-.032.06 0 .12.013.18.032 1.126-1.512 1.786-3.422 1.862-5.468h.817zm5.272 0h-3.456c-.06 1.972-.63 3.823-1.588 5.392a6.26 6.26 0 0 0 5.044-5.392zm-11.988 0H1.778a6.26 6.26 0 0 0 5.044 5.392c-.958-1.569-1.529-3.42-1.587-5.392zm1.544-7.173L4.7 1.624A6.26 6.26 0 0 0 1.778 6.75h3.457c.06-1.891.586-3.67 1.544-5.173zm3.313-.72a10.19 10.19 0 0 0-1.862 5.393h3.724c-.076-1.966-.736-3.82-1.862-5.333a.52.52 0 0 0-.18-.031.52.52 0 0 0-.18.031l.36-.06zm3.312.72c.957 1.503 1.484 3.282 1.543 5.173h3.457a6.26 6.26 0 0 0-4.921-5.127l-.079-.046z"/>
              </svg>
              English (IN)
            </button>
            <button className="footer-currency-btn">
              ₹ INR
            </button>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'18px', width:'18px', fill:'currentColor'}}><path d="M28 16c0-6.627-5.373-12-12-12S4 9.373 4 16c0 5.99 4.388 10.954 10.125 11.854v-8.385H11.08v-3.47h3.047V13.36c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H19.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C23.612 26.954 28 21.989 28 16z"/></svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'18px', width:'18px', fill:'currentColor'}}><path d="M31 6.36c-1.14.51-2.37.86-3.67 1.01a6.6 6.6 0 0 0 2.8-3.53 13.2 13.2 0 0 1-4.17 1.59 6.55 6.55 0 0 0-11.16 5.97 18.57 18.57 0 0 1-13.48-6.84 6.55 6.55 0 0 0 2.03 8.74 6.5 6.5 0 0 1-2.96-.82v.08a6.56 6.56 0 0 0 5.25 6.42 6.58 6.58 0 0 1-2.96.11 6.56 6.56 0 0 0 6.13 4.55 13.15 13.15 0 0 1-9.67 2.73 18.5 18.5 0 0 0 10.03 2.94c12.04 0 18.62-9.97 18.62-18.62 0-.28 0-.57-.02-.85a13.27 13.27 0 0 0 3.27-3.4z"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'18px', width:'18px', fill:'currentColor'}}><path d="M16 7.15c2.86 0 3.2.01 4.33.06 1.04.05 1.61.22 1.99.37.5.19.85.43 1.23.8.38.38.61.73.8 1.23.15.38.32.95.37 1.99.05 1.13.06 1.47.06 4.33s-.01 3.2-.06 4.33c-.05 1.04-.22 1.61-.37 1.99-.19.5-.43.85-.8 1.23-.38.38-.73.61-1.23.8-.38.15-.95.32-1.99.37-1.13.05-1.47.06-4.33.06s-3.2-.01-4.33-.06c-1.04-.05-1.61-.22-1.99-.37-.5-.19-.85-.43-1.23-.8-.38-.38-.61-.73-.8-1.23-.15-.38-.32-.95-.37-1.99-.05-1.13-.06-1.47-.06-4.33s.01-3.2.06-4.33c.05-1.04.22-1.61.37-1.99.19-.5.43-.85.8-1.23.38-.38.73-.61 1.23-.8.38-.15.95-.32 1.99-.37 1.13-.05 1.47-.06 4.33-.06zM16 4.3c-2.9 0-3.27.01-4.4.07-1.14.05-1.92.23-2.6.49-.71.28-1.32.65-1.93 1.25-.6.61-.97 1.22-1.25 1.93-.26.68-.44 1.46-.49 2.6-.06 1.13-.07 1.5-.07 4.4s.01 3.27.07 4.4c.05 1.14.23 1.92.49 2.6.28.71.65 1.32 1.25 1.93.61.6.1.22.97 1.25 1.93.68.26 1.46.44 2.6.49 1.13.06 1.5.07 4.4.07s3.27-.01 4.4-.07c1.14-.05 1.92-.23 2.6-.49.71-.28 1.32-.65 1.93-1.25.6-.61.97-1.22 1.25-1.93.26-.68.44-1.46.49-2.6.06-1.13.07-1.5.07-4.4s-.01-3.27-.07-4.4c-.05-1.14-.23-1.92-.49-2.6-.28-.71-.65-1.32-1.25-1.93-.61-.6-.1.22-.97-1.25-1.93-.68-.26-1.46-.44-2.6-.49-1.13-.06-1.5-.07-4.4-.07zM16 10.15a5.85 5.85 0 1 0 0 11.7 5.85 5.85 0 0 0 0-11.7zm0 9.27a3.42 3.42 0 1 1 0-6.84 3.42 3.42 0 0 1 0 6.84zm4.86-9.61a1.27 1.27 0 1 0 0-2.54 1.27 1.27 0 0 0 0 2.54z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
