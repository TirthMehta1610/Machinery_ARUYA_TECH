import './MachineCard.css'

function MachineCard({ machine }) {
  return (
    <div className="machine-card">
      {/* <div className="card-image">
        <img src={machine.image} alt={machine.name} />
        <span className={`badge ${machine.available ? 'available' : 'unavailable'}`}>
          {machine.available ? '✓ Available' : '✗ Unavailable'}
        </span>
      </div> */}

      <div className="card-content">
        <h3 className="machine-name">{machine.name}</h3>

        <div className="machine-specs">
          <p>{machine.specs}</p>
        </div>

        <div className="machine-details">
          <div className="detail-item">
            <span className="detail-label">Category:</span>
            <span className="detail-value">{machine.category}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Location:</span>
            <span className="detail-value">{machine.location}</span>
          </div>
        </div>

        <div className="price-section">
          <div className="price">
            <span className="amount">₹{machine.price_per_day.toLocaleString()}</span>
            <span className="period">/day</span>
          </div>
        </div>

        <button
          disabled={!machine.available}
          className={`book-btn ${machine.available ? 'active' : 'disabled'}`}
        >
          {machine.available ? 'Request Booking' : 'Not Available'}
        </button>
      </div>
    </div>
  )
}

export default MachineCard
