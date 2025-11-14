import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo">
            🚂 RailBook
          </Link>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/results">Trains</Link></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => alert('Support: Call 139 for railway enquiries or email support@railbook.com')}>Support</span></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;