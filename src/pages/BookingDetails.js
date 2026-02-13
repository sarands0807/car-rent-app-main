import React from 'react';
import { useLocation } from 'react-router-dom';

const BookingDetails = () => {
  const location = useLocation();
  const booking = location.state?.booking;

  if (!booking) {
    return <div>No booking details available.</div>;
  }

  return (
    <div className="booking-details-container">
      <h1>Booking Details</h1>
      <div className="booking-details-card">
        <p><strong>Booking ID:</strong> {booking.bookingId || booking.id}</p>
        <p><strong>User ID:</strong> {booking.userId}</p>
        <p><strong>Vehicle ID:</strong> {booking.vehicleId}</p>
        <p><strong>Start Date:</strong> {booking.startDate}</p>
        <p><strong>End Date:</strong> {booking.endDate}</p>
        <p><strong>Status:</strong> {booking.status}</p>
        <p><strong>Total Price:</strong> ${booking.totalPrice}</p>
        <p><strong>Created At:</strong> {booking.createdAt}</p>
      </div>
    </div>
  );
};

export default BookingDetails;
