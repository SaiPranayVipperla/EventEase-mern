import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const VenuesPage = () => {
  const [eventHalls, setEventHalls] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackImage =
    'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=800&q=80';

  useEffect(() => {
    const fetchEventHalls = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/eventhalls');
        const data = await response.json();
        setEventHalls(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching event halls:', error);
        setLoading(false);
      }
    };

    fetchEventHalls();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center flex-grow bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-24 text-center px-4">
        <h1 className="text-5xl font-bold mb-4">Explore Our Venues</h1>
        <p className="text-xl max-w-2xl mb-8">
          Find the perfect venue for your next event from our wide selection of locations.
        </p>
      </section>

      {/* Venue Listings */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-purple-600 mb-12">Our Top Venues</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {loading ? (
              <div>Loading...</div>
            ) : eventHalls.length > 0 ? (
              eventHalls.map((eventHall) => (
                <div
                  key={eventHall._id}
                  className="w-72 bg-white text-gray-800 rounded-xl shadow-md overflow-hidden hover:scale-105 transition duration-200 cursor-pointer"
                >
                  <img
                    src={
                      eventHall.images && eventHall.images.length > 0
                        ? eventHall.images[0]
                        : fallbackImage
                    }
                    alt={eventHall.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="text-xl font-semibold">{eventHall.name}</h3>
                    <p className="text-sm">{eventHall.location}</p>
                    <p className="text-sm">Capacity: {eventHall.maxCapacity}</p>
                    <p className="text-sm">Price: ${eventHall.pricePerHour}/hour</p>
                    <Link
                      to={`/venue-details/${eventHall._id}`}
                      state={{ hall: eventHall }}
                      className="w-full mt-3 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition duration-200 text-sm font-medium text-center"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div>No venues found</div>
            )}
          </div>
        </div>
      </section>

      <footer className="text-center text-sm py-6 bg-gray-50 text-gray-600">
        &copy; 2025 EventEase. All Rights Reserved.
      </footer>
    </div>
  );
};

export default VenuesPage;
