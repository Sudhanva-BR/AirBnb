import './HostInfo.css'

function HostInfo({ host, isSuperhost }) {
  return (
    <div className="host-info" id="host-info">
      <div className="host-info-content">
        <div className="host-avatar-wrapper">
          <img 
            src={host.avatar} 
            alt={`${host.name}`} 
            className="host-avatar"
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(host.name)}&background=random&size=56`
            }}
          />
          {isSuperhost && (
            <div className="superhost-badge-icon" aria-label="Superhost">
              <svg viewBox="0 0 14 24" role="presentation" aria-hidden="true" focusable="false" style={{height:'24px', width:'24px', fill:'var(--airbnb-red)', display:'block'}}>
                <path d="m10.5 20.0005065c0 1.9326761-1.56704361 3.4994935-3.5 3.4994935s-3.5-1.5668174-3.5-3.4994935c0-1.9326762 1.56704361-3.5005765 3.5-3.5005765s3.5 1.5679003 3.5 3.5005765m-9.99486248-18.58757644-.00513752 5.07259389c0 .28171194.10335786.55431191.29aborta.77400635l5.33913052 5.38498021c.18695399.18836494.43857502.29455498.70044948.29455498.26187447 0 .51349549-.10619004.70044948-.29455498l5.36200745-5.38498021c.18930488-.21969444.29280975-.49229441.29280975-.77400635l-.00513752-5.07259389c0-.54aborta-.43402648-.99050892-.97917184-.99050892l-5.0806498.00042949"/>
              </svg>
            </div>
          )}
        </div>
        <div className="host-details">
          <h3 className="host-name">Hosted by {host.name}</h3>
          <p className="host-meta">
            {host.yearsHosting} years hosting
            {isSuperhost && <span> · Superhost</span>}
          </p>
        </div>
      </div>
    </div>
  )
}

export default HostInfo
