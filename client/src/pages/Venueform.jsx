import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const Venueform = () => {
  const location = useLocation();
  const hall = location.state?.hall;

  const [formData, setFormData] = useState({
    eventHallId: '',
    eventType: '',
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    amenities: []
  });

  const [calculatedDuration, setCalculatedDuration] = useState(0);
  const [calculatedPrice, setCalculatedPrice] = useState(0);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (hall) {
      setFormData(prev => ({ ...prev, eventHallId: hall._id }));
    }
  }, [hall]);

  useEffect(() => {
    // Calculate duration and price whenever date/time inputs change
    if (formData.startDate && formData.startTime && formData.endDate && formData.endTime && hall) {
      const start = new Date(`${formData.startDate}T${formData.startTime}`);
      const end = new Date(`${formData.endDate}T${formData.endTime}`);
      
      // Calculate duration in hours
      const durationInHours = (end - start) / (1000 * 60 * 60);
      
      if (durationInHours > 0) {
        setCalculatedDuration(durationInHours.toFixed(1));
        setCalculatedPrice((durationInHours * hall.pricePerHour).toFixed(2));
      } else {
        setCalculatedDuration(0);
        setCalculatedPrice(0);
      }
    }
  }, [formData.startDate, formData.startTime, formData.endDate, formData.endTime, hall]);

  const generateTimeOptions = () => {
    const times = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
        times.push(time);
      }
    }
    return times;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'amenities') {
      setFormData(prev => {
        const updatedAmenities = checked
          ? [...prev.amenities, value]
          : prev.amenities.filter(amenity => amenity !== value);

        return { ...prev, amenities: updatedAmenities };
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate duration is at least 1 hour
    if (calculatedDuration <= 0) {
      setMessage('Event duration must be at least 1 hour');
      return;
    }

    // Validate all required fields are filled
    if (!formData.eventType || !formData.startDate || !formData.startTime || 
        !formData.endDate || !formData.endTime) {
      setMessage('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    const token = localStorage.getItem('token');

    const startDate = new Date(`${formData.startDate}T${formData.startTime}`);
    const endDate = new Date(`${formData.endDate}T${formData.endTime}`);

    const payload = {
      eventHallId: formData.eventHallId,
      eventType: formData.eventType,
      startDate,
      endDate,
      duration: parseFloat(calculatedDuration),
      totalPrice: parseFloat(calculatedPrice),
      amenities: formData.amenities
    };

    try {
      const response = await axios.post('http://localhost:5000/api/bookings', payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMessage(response.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Booking failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
        {hall && (
          <div className="relative">
            <img
              src={hall.images && hall.images.length > 0 ? hall.images[0] : ''}
              alt={hall.name}
              className="w-full h-64 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <h2 className="text-3xl font-bold text-white">{hall.name}</h2>
              <p className="text-indigo-200">{hall.location}</p>
              <p className="text-white mt-2">Price: ${hall.pricePerHour}/hour</p>
            </div>
          </div>
        )}

        <div className="p-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-800">Book Your Event</h3>
            <p className="mt-2 text-gray-600">Fill out the form below to reserve your venue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Type*</label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                >
                  <option value="">Select Event Type</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday Party">Birthday Party</option>
                  <option value="Conference">Conference</option>
                  <option value="Engagement">Engagement</option>
                  <option value="Corporate Meeting">Corporate Meeting</option>
                </select>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-lg font-medium text-gray-800 mb-4">Event Timing*</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date*</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time*</label>
                  <select
                    name="startTime"
                    value={formData.startTime}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  >
                    {generateTimeOptions().map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date*</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    min={formData.startDate || new Date().toISOString().split('T')[0]}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time*</label>
                  <select
                    name="endTime"
                    value={formData.endTime}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  >
                    {generateTimeOptions().map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-500">Duration</p>
                  <p className="text-xl font-semibold">
                    {calculatedDuration > 0 ? `${calculatedDuration} hours` : '--'}
                  </p>
                  {calculatedDuration <= 0 && (
                    <p className="text-xs text-red-500 mt-1">End time must be after start time</p>
                  )}
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-500">Total Price</p>
                  <p className="text-xl font-semibold">
                    {calculatedPrice > 0 ? `$${calculatedPrice}` : '--'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {['Catering', 'Photography/Videography', 'Fireworks'].map(amenity => (
                  <div key={amenity} className="flex items-center">
                    <input
                      type="checkbox"
                      name="amenities"
                      value={amenity}
                      checked={formData.amenities.includes(amenity)}
                      onChange={handleChange}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label className="ml-2 text-sm text-gray-700">{amenity}</label>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting || calculatedDuration <= 0}
                className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-200 ${
                  (isSubmitting || calculatedDuration <= 0) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? 'Processing...' : 'Confirm Booking'}
              </button>
            </div>
          </form>

          {message && (
            <div className={`mt-6 p-4 rounded-lg ${
              message.includes('failed') || message.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
            }`}>
              <p className="text-center font-medium">{message}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Venueform;