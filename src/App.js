import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TrainResults from './pages/TrainResults';
import PassengerDetails from './pages/PassengerDetails';
import SeatSelection from './pages/SeatSelection';
import Payment from './pages/Payment';
import TicketConfirmation from './pages/TicketConfirmation';
import './styles/index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<TrainResults />} />
          <Route path="/passenger-details" element={<PassengerDetails />} />
          <Route path="/seats" element={<SeatSelection />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirmation" element={<TicketConfirmation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;