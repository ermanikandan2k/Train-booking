import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const TicketConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { 
    train, 
    searchData, 
    passengers, 
    selectedSeats, 
    coach, 
    pnr, 
    totalAmount, 
    paymentMethod 
  } = location.state || {};

  const downloadTicket = () => {
    const ticketData = {
      pnr,
      train: `${train.number} - ${train.name}`,
      route: `${searchData.from} → ${searchData.to}`,
      date: searchData.date,
      departure: train.departure.time,
      arrival: train.arrival.time,
      seats: selectedSeats,
      passengers: passengers.map(p => `${p.name} (${p.age}Y, ${p.gender})`),
      totalAmount,
      paymentMethod,
      bookingTime: new Date().toLocaleString()
    };

    const dataStr = JSON.stringify(ticketData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ticket_${pnr}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!train || !pnr) {
    return (
      <div className="page">
        <div className="container">
          <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
            <h3>No booking confirmation found</h3>
            <button className="btn" onClick={() => navigate('/')}>
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '10px' }}>🎉</div>
          <h2 className="page-title">Booking Confirmed!</h2>
          <p style={{ color: 'var(--secondary)', fontSize: '1.2rem', fontWeight: '600' }}>
            Your train ticket has been booked successfully
          </p>
        </div>

        <div className="ticket">
          <div className="ticket-header">
            <h3 style={{ color: 'var(--primary)', marginBottom: '5px' }}>
              🚂 RailBook E-Ticket
            </h3>
            <div className="pnr">PNR: {pnr}</div>
            <p style={{ color: 'var(--text)', opacity: 0.7 }}>
              Booked on {new Date().toLocaleDateString()}
            </p>
          </div>

          <div className="ticket-details">
            <div className="detail-row">
              <span>Train:</span>
              <strong>{train.number} - {train.name}</strong>
            </div>

            <div className="detail-row">
              <span>Route:</span>
              <strong>{searchData.from} → {searchData.to}</strong>
            </div>

            <div className="detail-row">
              <span>Journey Date:</span>
              <strong>{searchData.date}</strong>
            </div>

            <div className="detail-row">
              <span>Departure:</span>
              <strong>{train.departure.time} from {train.departure.station}</strong>
            </div>

            <div className="detail-row">
              <span>Arrival:</span>
              <strong>{train.arrival.time} at {train.arrival.station}</strong>
            </div>

            <div className="detail-row">
              <span>Duration:</span>
              <strong>{train.duration}</strong>
            </div>

            <div className="detail-row">
              <span>Class:</span>
              <strong>{searchData.class}</strong>
            </div>

            <div className="detail-row">
              <span>Coach & Seats:</span>
              <strong>{selectedSeats.join(', ')}</strong>
            </div>

            <div className="detail-row">
              <span>Passengers:</span>
              <div>
                {passengers.map((passenger, index) => (
                  <div key={index} style={{ marginBottom: '5px' }}>
                    <strong>{passenger.name}</strong> ({passenger.age}Y, {passenger.gender})
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-row" style={{ 
              borderTop: '2px solid var(--primary)', 
              paddingTop: '15px', 
              marginTop: '20px' 
            }}>
              <span>Total Paid:</span>
              <strong style={{ color: 'var(--secondary)', fontSize: '1.2rem' }}>
                ₹{totalAmount}
              </strong>
            </div>

            <div className="detail-row">
              <span>Payment Method:</span>
              <strong style={{ textTransform: 'uppercase' }}>{paymentMethod}</strong>
            </div>
          </div>

          <div className="qr-code">
            <div>
              <div style={{ fontSize: '2rem', marginBottom: '5px' }}>📱</div>
              <div>QR Code</div>
              <div style={{ fontSize: '10px', opacity: 0.7 }}>Scan for details</div>
            </div>
          </div>

          <div style={{ 
            textAlign: 'center', 
            marginTop: '25px', 
            padding: '15px', 
            background: 'var(--light-purple)', 
            borderRadius: '12px',
            fontSize: '0.9rem',
            color: 'var(--text)'
          }}>
            <strong>Important:</strong> Please carry a valid ID proof during your journey. 
            Arrive at the station at least 30 minutes before departure.
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          justifyContent: 'center', 
          marginTop: '30px',
          flexWrap: 'wrap'
        }}>
          <button 
            className="btn btn-large btn-secondary"
            onClick={downloadTicket}
          >
            📥 Download Ticket
          </button>
          
          <button 
            className="btn btn-large"
            onClick={() => navigate('/')}
          >
            🏠 Book Another Ticket
          </button>
        </div>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '30px',
          padding: '20px',
          background: 'rgba(0, 209, 160, 0.1)',
          borderRadius: '12px',
          border: '1px solid var(--secondary)'
        }}>
          <h4 style={{ color: 'var(--secondary)', marginBottom: '10px' }}>
            🎊 Thank you for choosing RailBook!
          </h4>
          <p style={{ color: 'var(--text)', opacity: 0.8 }}>
            Have a safe and comfortable journey. For any queries, contact our support team.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TicketConfirmation;