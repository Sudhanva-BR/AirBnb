import './ThingsToKnow.css'

function ThingsToKnow({ data }) {
  if (!data) return null;
  
  return (
    <div className="things-section">
      <div className="things-container">
        {/* Cancellation Policy */}
        <div className="things-column">
          <div className="things-icon">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
              <path d="M26 2a2 2 0 0 1 2 2v24a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h20zm0 2H6v24h20V4zm-7.29 9.29L20.12 14.7 17.41 17.4l2.71 2.71-1.41 1.41-2.71-2.7-2.71 2.7-1.41-1.41 2.7-2.71-2.7-2.71 1.41-1.41 2.71 2.7 2.71-2.7z"/>
            </svg>
          </div>
          <h3 className="things-title">{data.cancellation.title}</h3>
          <ul className="things-list">
            {data.cancellation.details.map((detail, idx) => (
              <li key={idx} className="things-item">{detail}</li>
            ))}
          </ul>
          <button className="things-more-btn">
            Learn more
            <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{height:'12px', width:'12px', fill:'currentColor', marginLeft:'4px'}}><path d="m4.29 5.47a.75.75 0 0 0-1.06 1.06l5.47 5.47 5.47-5.47a.75.75 0 1 0-1.06-1.06l-4.41 4.41z" fillRule="evenodd"/></svg>
          </button>
        </div>

        {/* House Rules */}
        <div className="things-column">
          <div className="things-icon">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
              <path d="M22 2a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16zm0 2H6v20h16V4zm-2 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM12 9v2H8V9h4zm0 4v2H8v-2h4zm0 4v2H8v-2h4z"/>
            </svg>
          </div>
          <h3 className="things-title">{data.rules.title}</h3>
          <ul className="things-list">
            {data.rules.details.map((detail, idx) => (
              <li key={idx} className="things-item">{detail}</li>
            ))}
          </ul>
          <button className="things-more-btn">
            Learn more
            <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{height:'12px', width:'12px', fill:'currentColor', marginLeft:'4px'}}><path d="m4.29 5.47a.75.75 0 0 0-1.06 1.06l5.47 5.47 5.47-5.47a.75.75 0 1 0-1.06-1.06l-4.41 4.41z" fillRule="evenodd"/></svg>
          </button>
        </div>

        {/* Safety & Property */}
        <div className="things-column">
          <div className="things-icon">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display:'block', height:'24px', width:'24px', fill:'currentColor'}}>
              <path d="M16 2L3 6v10c0 7.27 5.44 13.52 13 15 7.56-1.48 13-7.73 13-15V6L16 2zm11 14c0 6.22-4.5 11.66-11 12.96C9.5 27.66 5 22.22 5 16V7.53l11-3.38 11 3.38V16z"/>
            </svg>
          </div>
          <h3 className="things-title">{data.safety.title}</h3>
          <ul className="things-list">
            {data.safety.details.map((detail, idx) => (
              <li key={idx} className="things-item">{detail}</li>
            ))}
          </ul>
          <button className="things-more-btn">
            Learn more
            <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{height:'12px', width:'12px', fill:'currentColor', marginLeft:'4px'}}><path d="m4.29 5.47a.75.75 0 0 0-1.06 1.06l5.47 5.47 5.47-5.47a.75.75 0 1 0-1.06-1.06l-4.41 4.41z" fillRule="evenodd"/></svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ThingsToKnow
