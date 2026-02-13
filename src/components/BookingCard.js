import React from 'react';

const BookingCard = ({ booking }) => {
    return (
        <div className="booking-card">
            <h4>Booking #{booking.booking_id || booking.id}</h4>
            <p><strong>User ID:</strong> {booking.user_id || booking.userId}</p>
            <p><strong>Vehicle ID:</strong> {booking.car_id || booking.vehicleId}</p>
            <p><strong>Start Date:</strong> {booking.start_date || booking.startDate}</p>
            <p><strong>End Date:</strong> {booking.end_date || booking.endDate}</p>
            <p><strong>Status:</strong> {booking.status || 'Pending'}</p>
            <p><strong>Total Price:</strong> ${booking.total_price || booking.totalPrice || '0.00'}</p>
        </div>
    );
};

export default BookingCard;
