import React from 'react';
import { useHistory } from 'react-router-dom';

const UserDashboard = () => {
  const history = useHistory();
  return (
    <div className="user-dashboard">
      <h1>User Dashboard</h1>
      <nav>
        <ul>
          <li><button onClick={() => history.push('/vehicles')}>Browse Vehicles</button></li>
          <li><button onClick={() => history.push('/booking-details')}>My Bookings</button></li>
        </ul>
      </nav>
      {/* Add more user-specific content here */}
    </div>
  );
};

export default UserDashboard;
