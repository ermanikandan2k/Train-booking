import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--text)',
      color: 'var(--white)',
      textAlign: 'center',
      padding: '20px 0',
      marginTop: '40px'
    }}>
      <div className="container">
        <p>&copy; 2024 RailBook. All rights reserved. | Made with ❤️ for travelers</p>
      </div>
    </footer>
  );
};

export default Footer;