import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { stations } from '../data/trainData';

const Home = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: new Date().toISOString().split('T')[0],
    class: 'SL',
    passengers: 1
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchData.from || !searchData.to) {
      alert('Please select both departure and destination stations');
      return;
    }
    
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    
    navigate('/results', { state: searchData });
  };

  return (
    <div className="home-hero">
      <div className="container">
        <form className="search-form glass-card" onSubmit={handleSearch}>
          <h1>Book Your Train Journey</h1>
          
          <div className="form-row">
            <div className="form-group">
              <select
                name="from"
                value={searchData.from}
                onChange={handleInputChange}
                className="form-input"
                required
              >
                <option value="">From Station</option>
                {stations.map(station => (
                  <option key={station.code} value={station.code}>
                    {station.name} ({station.code})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <select
                name="to"
                value={searchData.to}
                onChange={handleInputChange}
                className="form-input"
                required
              >
                <option value="">To Station</option>
                {stations.map(station => (
                  <option key={station.code} value={station.code}>
                    {station.name} ({station.code})
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <input
                type="date"
                name="date"
                value={searchData.date}
                onChange={handleInputChange}
                className="form-input"
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            
            <div className="form-group">
              <select
                name="class"
                value={searchData.class}
                onChange={handleInputChange}
                className="form-input"
              >
                <option value="SL">Sleeper (SL)</option>
                <option value="3A">AC 3 Tier (3A)</option>
                <option value="2A">AC 2 Tier (2A)</option>
                <option value="1A">AC First Class (1A)</option>
                <option value="CC">Chair Car (CC)</option>
                <option value="2S">Second Sitting (2S)</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group form-row-full">
              <input
                type="number"
                name="passengers"
                value={searchData.passengers}
                onChange={handleInputChange}
                className="form-input"
                min="1"
                max="6"
                placeholder="Number of Passengers"
                required
              />
            </div>
          </div>
          
          <button type="submit" className="btn btn-large form-row-full" disabled={loading}>
            {loading ? (
              <div className="spinner" style={{ width: '20px', height: '20px', margin: '0 auto' }}></div>
            ) : (
              'Search Trains 🔍'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Home;