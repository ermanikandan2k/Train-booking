import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PassengerDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train, searchData } = location.state || {};
  
  const [passengers, setPassengers] = useState(
    Array.from({ length: searchData?.passengers || 1 }, (_, index) => ({
      id: index + 1,
      name: '',
      age: '',
      gender: '',
      idType: 'Aadhar',
      idNumber: ''
    }))
  );

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index][field] = value;
    setPassengers(updatedPassengers);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all passengers
    const isValid = passengers.every(passenger => 
      passenger.name && passenger.age && passenger.gender && passenger.idNumber
    );
    
    if (!isValid) {
      alert('Please fill all passenger details');
      return;
    }
    
    navigate('/seats', { 
      state: { 
        train, 
        searchData, 
        passengers 
      } 
    });
  };

  if (!train) {
    return (
      <div className="page">
        <div className="container">
          <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
            <h3>No train selected</h3>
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
        <h2 className="page-title">Passenger Details</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px' }}>
          <div className="glass-card" style={{ padding: '30px' }}>
            <form onSubmit={handleSubmit}>
              {passengers.map((passenger, index) => (
                <div key={passenger.id} style={{ marginBottom: '30px' }}>
                  <h3 style={{ 
                    color: 'var(--primary)', 
                    marginBottom: '20px',
                    borderBottom: '2px solid var(--light-purple)',
                    paddingBottom: '10px'
                  }}>
                    Passenger {index + 1}
                  </h3>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <input
                        type="text"
                        placeholder=" "
                        value={passenger.name}
                        onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                        className="form-input"
                        required
                      />
                      <label className="form-label">Full Name</label>
                    </div>
                    
                    <div className="form-group">
                      <input
                        type="number"
                        placeholder=" "
                        value={passenger.age}
                        onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                        className="form-input"
                        min="1"
                        max="120"
                        required
                      />
                      <label className="form-label">Age</label>
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <select
                        value={passenger.gender}
                        onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                        className="form-input"
                        required
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <select
                        value={passenger.idType}
                        onChange={(e) => handlePassengerChange(index, 'idType', e.target.value)}
                        className="form-input"
                      >
                        <option value="Aadhar">Aadhar Card</option>
                        <option value="PAN">PAN Card</option>
                        <option value="Passport">Passport</option>
                        <option value="DrivingLicense">Driving License</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder=" "
                      value={passenger.idNumber}
                      onChange={(e) => handlePassengerChange(index, 'idNumber', e.target.value)}
                      className="form-input"
                      required
                    />
                    <label className="form-label">{passenger.idType} Number</label>
                  </div>
                </div>
              ))}
              
              <button type="submit" className="btn btn-large" style={{ width: '100%' }}>
                Proceed to Seat Selection 🪑
              </button>
            </form>
          </div>
          
          {/* Train Summary */}
          <div className="glass-card" style={{ padding: '24px', height: 'fit-content' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Journey Summary</h3>
            
            <div className="detail-row">
              <span>Train:</span>
              <strong>{train.number} - {train.name}</strong>
            </div>
            
            <div className="detail-row">
              <span>Route:</span>
              <strong>{searchData.from} → {searchData.to}</strong>
            </div>
            
            <div className="detail-row">
              <span>Date:</span>
              <strong>{searchData.date}</strong>
            </div>
            
            <div className="detail-row">
              <span>Departure:</span>
              <strong>{train.departure.time}</strong>
            </div>
            
            <div className="detail-row">
              <span>Arrival:</span>
              <strong>{train.arrival.time}</strong>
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
              <span>Passengers:</span>
              <strong>{searchData.passengers}</strong>
            </div>
            
            <div className="detail-row" style={{ 
              borderTop: '2px solid var(--primary)', 
              paddingTop: '15px', 
              marginTop: '15px',
              fontSize: '1.1rem',
              fontWeight: '700'
            }}>
              <span>Total Fare:</span>
              <strong style={{ color: 'var(--secondary)' }}>
                ₹{(train.availability[searchData.class]?.price || 0) * searchData.passengers}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassengerDetails;