import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { trainData } from '../data/trainData';

const TrainResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchData = location.state || {
    from: 'NDLS',
    to: 'CSMT',
    date: new Date().toISOString().split('T')[0],
    class: 'SL',
    passengers: 1
  };
  
  const [trains, setTrains] = useState([]);
  const [sortBy, setSortBy] = useState('time');
  const [filters, setFilters] = useState({
    ac: false,
    sleeper: false,
    chairCar: false
  });

  useEffect(() => {
    let filteredTrains = [...trainData];

    // Apply filters
    if (filters.ac) {
      filteredTrains = filteredTrains.filter(train => 
        train.availability['3A'] || train.availability['2A'] || train.availability['1A']
      );
    }
    if (filters.sleeper) {
      filteredTrains = filteredTrains.filter(train => train.availability['SL']);
    }
    if (filters.chairCar) {
      filteredTrains = filteredTrains.filter(train => 
        train.availability['CC'] || train.availability['2S']
      );
    }

    // Apply sorting
    filteredTrains.sort((a, b) => {
      switch (sortBy) {
        case 'time':
          return a.departure.time.localeCompare(b.departure.time);
        case 'duration':
          return parseInt(a.duration) - parseInt(b.duration);
        case 'price':
          const priceA = a.availability[searchData.class]?.price || 999999;
          const priceB = b.availability[searchData.class]?.price || 999999;
          return priceA - priceB;
        default:
          return 0;
      }
    });

    setTrains(filteredTrains);
  }, [searchData, sortBy, filters]);

  const handleBookTrain = (train) => {
    navigate('/passenger-details', { state: { train, searchData } });
  };

  const handleFilterChange = (filterName) => {
    setFilters({
      ...filters,
      [filterName]: !filters[filterName]
    });
  };

  return (
    <div className="page">
      <div className="container">
        <div className="results-header glass-card">
          <h2 className="page-title">Available Trains</h2>
          <p style={{ textAlign: 'center', color: 'var(--text)', opacity: 0.8 }}>
            {searchData.from} → {searchData.to} | {searchData.date} | {searchData.passengers} Passenger(s)
          </p>
        </div>

        <div className="filters-section glass-card">
          <div className="filters-row">
            <div className="filter-group">
              <label style={{ fontWeight: '600', color: 'var(--primary)' }}>Sort by:</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="form-input"
                style={{ width: 'auto', minWidth: '150px', margin: '0 10px' }}
              >
                <option value="time">Departure Time</option>
                <option value="duration">Duration</option>
                <option value="price">Price</option>
              </select>
            </div>
            
            <div className="filter-group">
              <div className="checkbox-group">
                <input 
                  type="checkbox" 
                  id="ac"
                  checked={filters.ac}
                  onChange={() => handleFilterChange('ac')}
                />
                <label htmlFor="ac">AC Trains</label>
              </div>
              <div className="checkbox-group">
                <input 
                  type="checkbox" 
                  id="sleeper"
                  checked={filters.sleeper}
                  onChange={() => handleFilterChange('sleeper')}
                />
                <label htmlFor="sleeper">Sleeper</label>
              </div>
              <div className="checkbox-group">
                <input 
                  type="checkbox" 
                  id="chairCar"
                  checked={filters.chairCar}
                  onChange={() => handleFilterChange('chairCar')}
                />
                <label htmlFor="chairCar">Chair Car</label>
              </div>
            </div>
          </div>
        </div>

        <div className="trains-section">
          {trains.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
              <h3>No trains found matching your criteria</h3>
              <p>Try adjusting your filters or search parameters</p>
            </div>
          ) : (
            trains.map(train => (
              <div key={train.id} className="train-card">
                <div className="train-header">
                  <div className="train-info">
                    <h3>{train.number} - {train.name}</h3>
                    <p style={{ color: 'var(--text)', opacity: 0.7 }}>
                      {train.type} | Platform: {train.platform}
                    </p>
                  </div>
                  
                  <div className="train-route">
                    <div className="station">
                      <h4>{train.departure.time}</h4>
                      <p>{train.departure.station}</p>
                    </div>
                    
                    <div className="journey-info">
                      <p style={{ fontWeight: '600', color: 'var(--primary)' }}>
                        {train.duration}
                      </p>
                      <p style={{ fontSize: '1.5rem' }}>🚂</p>
                    </div>
                    
                    <div className="station">
                      <h4>{train.arrival.time}</h4>
                      <p>{train.arrival.station}</p>
                    </div>
                  </div>
                  
                  <div className="train-price">
                    <h3>₹{train.availability[searchData.class]?.price || 'N/A'}</h3>
                    <button 
                      className="btn btn-large"
                      onClick={() => handleBookTrain(train)}
                      disabled={!train.availability[searchData.class]}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
                
                <div className="availability">
                  {Object.entries(train.availability).map(([classType, info]) => (
                    <div key={classType} className="class-info">
                      <span>{classType}</span>
                      <small style={{ display: 'block', marginTop: '4px' }}>₹{info.price}</small>
                      <small style={{ 
                        display: 'block', 
                        color: info.available > 10 ? 'var(--secondary)' : 'var(--accent)',
                        fontWeight: '600'
                      }}>
                        {info.available > 0 ? `${info.available} Available` : 'Waiting List'}
                      </small>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TrainResults;