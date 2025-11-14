import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train, searchData, passengers, selectedSeats, coach } = location.state || {};
  
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    bankName: ''
  });
  const [processing, setProcessing] = useState(false);

  const baseFare = (train?.availability[searchData?.class]?.price || 0) * (passengers?.length || 1);
  const taxes = Math.round(baseFare * 0.05); // 5% tax
  const totalAmount = baseFare + taxes;

  const handleInputChange = (e) => {
    setPaymentDetails({
      ...paymentDetails,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    
    // Validate payment details based on selected method
    if (selectedMethod === 'upi' && !paymentDetails.upiId) {
      alert('Please enter UPI ID');
      return;
    }
    
    if (selectedMethod === 'card' && (!paymentDetails.cardNumber || !paymentDetails.expiryDate || !paymentDetails.cvv)) {
      alert('Please fill all card details');
      return;
    }
    
    if (selectedMethod === 'netbanking' && !paymentDetails.bankName) {
      alert('Please select bank');
      return;
    }

    setProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate PNR
    const pnr = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    
    navigate('/confirmation', {
      state: {
        train,
        searchData,
        passengers,
        selectedSeats,
        coach,
        pnr,
        totalAmount,
        paymentMethod: selectedMethod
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
        <h2 className="page-title">Payment</h2>
        
        <div className="payment-container">
          <div className="glass-card" style={{ padding: '30px' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '25px' }}>
              Choose Payment Method
            </h3>
            
            <div className="payment-methods">
              <div 
                className={`payment-method ${selectedMethod === 'upi' ? 'selected' : ''}`}
                onClick={() => setSelectedMethod('upi')}
              >
                <h4>💳 UPI Payment</h4>
                <p>Pay using UPI ID (Google Pay, PhonePe, Paytm)</p>
              </div>
              
              <div 
                className={`payment-method ${selectedMethod === 'card' ? 'selected' : ''}`}
                onClick={() => setSelectedMethod('card')}
              >
                <h4>💳 Credit/Debit Card</h4>
                <p>Visa, Mastercard, RuPay accepted</p>
              </div>
              
              <div 
                className={`payment-method ${selectedMethod === 'netbanking' ? 'selected' : ''}`}
                onClick={() => setSelectedMethod('netbanking')}
              >
                <h4>🏦 Net Banking</h4>
                <p>Pay directly from your bank account</p>
              </div>
            </div>

            <form onSubmit={handlePayment} style={{ marginTop: '30px' }}>
              {selectedMethod === 'upi' && (
                <div className="form-group">
                  <input
                    type="text"
                    name="upiId"
                    placeholder=" "
                    value={paymentDetails.upiId}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                  <label className="form-label">UPI ID (e.g., user@paytm)</label>
                </div>
              )}

              {selectedMethod === 'card' && (
                <>
                  <div className="form-group">
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder=" "
                      value={paymentDetails.cardNumber}
                      onChange={handleInputChange}
                      className="form-input"
                      maxLength="16"
                      required
                    />
                    <label className="form-label">Card Number</label>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder=" "
                        value={paymentDetails.expiryDate}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="MM/YY"
                        maxLength="5"
                        required
                      />
                      <label className="form-label">Expiry Date</label>
                    </div>
                    
                    <div className="form-group">
                      <input
                        type="text"
                        name="cvv"
                        placeholder=" "
                        value={paymentDetails.cvv}
                        onChange={handleInputChange}
                        className="form-input"
                        maxLength="3"
                        required
                      />
                      <label className="form-label">CVV</label>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="text"
                      name="cardName"
                      placeholder=" "
                      value={paymentDetails.cardName}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                    <label className="form-label">Cardholder Name</label>
                  </div>
                </>
              )}

              {selectedMethod === 'netbanking' && (
                <div className="form-group">
                  <select
                    name="bankName"
                    value={paymentDetails.bankName}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value="">Select Your Bank</option>
                    <option value="SBI">State Bank of India</option>
                    <option value="HDFC">HDFC Bank</option>
                    <option value="ICICI">ICICI Bank</option>
                    <option value="AXIS">Axis Bank</option>
                    <option value="PNB">Punjab National Bank</option>
                  </select>
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-large"
                style={{ width: '100%', marginTop: '20px' }}
                disabled={processing}
              >
                {processing ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                    Processing Payment...
                  </div>
                ) : (
                  `Pay ₹${totalAmount} 💰`
                )}
              </button>
            </form>
          </div>

          {/* Fare Summary */}
          <div className="fare-summary">
            <h3 style={{ color: 'var(--primary)', marginBottom: '20px' }}>
              Fare Summary
            </h3>
            
            <div className="fare-row">
              <span>Base Fare ({passengers.length} × ₹{train.availability[searchData.class]?.price})</span>
              <span>₹{baseFare}</span>
            </div>
            
            <div className="fare-row">
              <span>Taxes & Fees</span>
              <span>₹{taxes}</span>
            </div>
            
            <div className="fare-row fare-total">
              <span>Total Amount</span>
              <span style={{ color: 'var(--secondary)' }}>₹{totalAmount}</span>
            </div>

            <div style={{ marginTop: '25px', paddingTop: '20px', borderTop: '1px solid var(--light-purple)' }}>
              <h4 style={{ color: 'var(--primary)', marginBottom: '15px' }}>Journey Details</h4>
              
              <div className="fare-row">
                <span>Train:</span>
                <span>{train.number}</span>
              </div>
              
              <div className="fare-row">
                <span>Route:</span>
                <span>{searchData.from} → {searchData.to}</span>
              </div>
              
              <div className="fare-row">
                <span>Date:</span>
                <span>{searchData.date}</span>
              </div>
              
              <div className="fare-row">
                <span>Seats:</span>
                <span>{selectedSeats.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;