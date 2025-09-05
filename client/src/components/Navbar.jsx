import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation(); // Hook to get the current route

  return (
    <nav className="flex justify-between items-center py-3 px-6 bg-white shadow-md">
      {/* Logo on the left */}
      <div className="text-2xl font-bold text-purple-600">
        <Link to="/home">EventEase</Link>
      </div>

      {/* Navigation Links on the right */}
      <div className="space-x-6 text-indigo-600 font-medium">
        <Link
          to="/home"
          className={`hover:text-indigo-800 transition-colors ${location.pathname === '/home' ? 'border-b-2 border-indigo-600 pb-0.9' : ''}`}
        >
          HOME
        </Link>
        <Link
          to="/venues"
          className={`hover:text-indigo-800 transition-colors ${location.pathname === '/venues' ? 'border-b-2 border-indigo-600 pb-0.9' : ''}`}
        >
          VENUES
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
