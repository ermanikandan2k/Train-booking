import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const SeatSelection = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train, searchData, passengers } = location.state || {};
  
  const [selectedCoach, setSelectedCoach] = useState('S1');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatLayout, setSeatLayout] = useState([]);

  const coaches = {
    'S1': 'Sleeper Coach 1',
    'S2': 'Sleeper Coach 2', 
    'S3': 'Sleeper Coach 3',
    'A1': 'AC 3 Tier Coach 1',
    'A2': 'AC 3 Tier Coach 2',
    'CC': 'Chair Car'
  };

  useEffect(() => {
    // Generate seat layout (simplified)
    const seats = [];
    const totalSeats = 72; // Standard coach capacity
    const bookedSeats = [5, 12, 18, 23, 31, 45, 52, 67]; // Random booked seats
    
    for (let i = 1; i <= totalSeats; i++) {
      seats.push({
        number: i,
        status: bookedSeats.includes(i) ? 'booked' : 'available'
      });
    }
    
    setSeatLayout(seats);
    setSelectedSeats([]); // Reset selection when coach changes
  }, [selectedCoach]);

  const handleSeatClick = (seatNumber) => {
    const seat = seatLayout.find(s => s.number === seatNumber);
    if (seat.status === 'booked') return;

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      if (selectedSeats.length < passengers.length) {
        setSelectedSeats([...selectedSeats, seatNumber]);
      } else {
        alert(`You can only select ${passengers.length} seat(s)`);
      }
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length !== passengers.length) {
      alert(`Please select exactly ${passengers.length} seat(s)`);
      return;
    }

    const seatsWithCoach = selectedSeats.map(seatNum => `${selectedCoach}-${seatNum}`);
    
    navigate('/payment', {
      state: {
        train,
        searchData,
        passengers,
        selectedSeats: seatsWithCoach,
        coach: selectedCoach
      }
    });
  };

  if (!train) {
    return (
      <div className="page">
        <div className="container">
          <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
            <h3>No booking data found</h3>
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
        <h2 className="page-title">Select Your Seats</h2>
        
        <div className="seat-selection">
          <div className="glass-card" style={{ padding: '30px' }}>
            <div className="coach-selection">
              <h3 style={{ color: 'var(--primary)', marginBottom: '15px' }}>
                Choose Coach
              </h3>
              <select
                value={selectedCoach}
                onChange={(e) => setSelectedCoach(e.target.value)}
                className="form-input"
                style={{ marginBottom: '20px' }}
              >
                {Object.entries(coaches).map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </select>
            </div>

            <div className="seat-legend">
              <div className="legend-item">
                <div className="legend-color" style={{ background: 'var(--secondary)' }}></div>
                <span>Available</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ background: 'var(--accent)' }}></div>
                <span>Selected</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ background: 'var(--primary)' }}></div>
                <span>Booked</span>
              </div>
            </div>

            <div className="seat-grid">
              {seatLayout.map(seat => (
                <div
                  key={seat.number}
                  className={`seat ${seat.status} ${selectedSeats.includes(seat.number) ? 'selected' : ''}`}
                  onClick={() => handleSeatClick(seat.number)}
                >
                  {seat.number}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '30px', textAlign: 'center' }}>
              <p style={{ marginBottom: '15px', color: 'var(--text)' }}>
                Selected: {selectedSeats.length} / {passengers.length} seats
              </p>
              <button 
                className="btn btn-large"
                onClick={handleContinue}
                disabled={selectedSeats.length !== passengers.length}
              >
                Continue to Payment 💳
              </button>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="glass-card" style={{ padding: '24px', height: 'fit-content' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '20px' }}>
              Booking Summary
            </h3>
            
            <div className="detail-row">
              <span>Train:</span>
              <strong>{train.number}</strong>
            </div>
            
            <div className="detail-row">
              <span>Coach:</span>
              <strong>{coaches[selectedCoach]}</strong>
            </div>
            
            <div className="detail-row">
              <span>Selected Seats:</span>
              <strong>
                {selectedSeats.length > 0 
                  ? selectedSeats.map(seat => `${selectedCoach}-${seat}`).join(', ')
                  : 'None'
                }
              </strong>
            </div>
            
            <div className="detail-row">
              <span>Passengers:</span>
              <div>
                {passengers.map((passenger, index) => (
                  <div key={index} style={{ fontSize: '0.9rem', marginBottom: '5px' }}>
                    {passenger.name} ({passenger.age}Y, {passenger.gender})
                  </div>
                ))}
              </div>
            </div>
            
            <div className="detail-row" style={{ 
              borderTop: '2px solid var(--primary)', 
              paddingTop: '15px', 
              marginTop: '15px',
              fontSize: '1.1rem',
              fontWeight: '700'
            }}>
              <span>Total Amount:</span>
              <strong style={{ color: 'var(--secondary)' }}>
                ₹{(train.availability[searchData.class]?.price || 0) * passengers.length}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;