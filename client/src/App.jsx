import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Signup from './pages/Signup';
import Homepage from './pages/Homepage';
import Venuespage from './pages/Venuespage';
import Login from './pages/Login';
import Venueform from './pages/Venueform'; // <-- Import the new page

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} /> {/* Public entry point */}
        <Route path="/home" element={<Homepage />} />
        <Route path="/venues" element={<Venuespage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/venue-details/:id" element={<Venueform />} /> {/* New venue form route */}
      </Routes>
    </Router>
  );
};

export default App;
