import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center flex-grow bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-40 text-center px-4">
        <h1 className="text-5xl font-bold mb-4">Welcome to EventEase</h1>
        <p className="text-xl max-w-2xl mb-8">
          The easiest way to manage and book events at your favorite venues.
        </p>
        <button
          onClick={() => navigate('/venues')}
          className="px-6 py-3 bg-white text-indigo-600 font-medium rounded-full shadow-lg border border-indigo-100 hover:bg-indigo-50 hover:scale-105 transition duration-300 ease-in-out cursor-pointer"
        >
          Explore Venues
        </button>
      </section>

      {/* Feature Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-purple-600 mb-12">Why Choose EventEase?</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {/* Feature 1 */}
            <div className="w-64 p-6 bg-gradient-to-br from-purple-100 via-purple-200 to-purple-300 text-purple-800 rounded-xl shadow-md hover:scale-105 transition duration-200 cursor-pointer">
              <h3 className="text-xl font-semibold mb-3">Easy Booking</h3>
              <p>Our platform makes booking events as easy as a few clicks. Choose your venue and book instantly.</p>
            </div>

            {/* Feature 2 */}
            <div className="w-64 p-6 bg-gradient-to-br from-indigo-100 via-indigo-200 to-indigo-300 text-indigo-800 rounded-xl shadow-md hover:scale-105 transition duration-200 cursor-pointer">
              <h3 className="text-xl font-semibold mb-3">Wide Range of Venues</h3>
              <p>We offer a large selection of event venues to suit all your needs, from small gatherings to large conferences.</p>
            </div>

            {/* Feature 3 */}
            <div className="w-64 p-6 bg-gradient-to-br from-violet-100 via-violet-200 to-violet-300 text-violet-800 rounded-xl shadow-md hover:scale-105 transition duration-200 cursor-pointer">
              <h3 className="text-xl font-semibold mb-3">Secure Payments</h3>
              <p>Your transactions are safe with us. Book your venue with peace of mind and secure payment options.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-purple-600 mb-12">What Our Clients Say</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {/* Testimonial 1 */}
            <div className="w-64 p-6 bg-white text-gray-800 rounded-xl shadow-md hover:scale-105 transition duration-200">
              <p className="text-lg italic mb-4">"EventEase made our event planning a breeze! We found the perfect venue in no time and the booking process was seamless."</p>
              <h4 className="font-semibold">John Doe</h4>
              <p className="text-sm text-gray-500">CEO, XYZ Corp</p>
            </div>

            {/* Testimonial 2 */}
            <div className="w-64 p-6 bg-white text-gray-800 rounded-xl shadow-md hover:scale-105 transition duration-200">
              <p className="text-lg italic mb-4">"I can't imagine planning an event without EventEase. The selection of venues is amazing and the booking system is super easy to use."</p>
              <h4 className="font-semibold">Jane Smith</h4>
              <p className="text-sm text-gray-500">Event Manager, ABC Events</p>
            </div>

            {/* Testimonial 3 */}
            <div className="w-64 p-6 bg-white text-gray-800 rounded-xl shadow-md hover:scale-105 transition duration-200">
              <p className="text-lg italic mb-4">"EventEase exceeded our expectations. Everything was smooth from start to finish, and the customer support team was fantastic!"</p>
              <h4 className="font-semibold">Emily Johnson</h4>
              <p className="text-sm text-gray-500">Wedding Planner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm py-6 bg-gray-50 text-gray-600">
        &copy; 2025 EventEase. All Rights Reserved.
      </footer>
    </div>
  );
};

export default Homepage;
