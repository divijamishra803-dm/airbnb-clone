import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const [myBookings, setMyBookings] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      api.get('/bookings/my', {
        headers: { Authorization: `Bearer ${user.token}` },
      }).then((res) => setMyBookings(res.data));
    }
  }, [user]);

  if (!user) return <p>Please log in to view your dashboard.</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>My Bookings</h1>
      {myBookings.map((booking) => (
        <div key={booking._id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px' }}>
          <h3>{booking.listing?.title}</h3>
          <p>{new Date(booking.checkIn).toLocaleDateString()} → {new Date(booking.checkOut).toLocaleDateString()}</p>
          <p>Total: ₹{booking.totalPrice}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;