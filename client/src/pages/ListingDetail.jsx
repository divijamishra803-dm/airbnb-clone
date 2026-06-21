import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

function ListingDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [message, setMessage] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/listings/${id}`).then((res) => setListing(res.data));
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await api.post('/bookings', { listingId: id, checkIn, checkOut }, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setMessage('Booking confirmed!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Booking failed');
    }
  };

  if (!listing) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>{listing.title}</h1>
      <p>{listing.location}</p>
      <p>{listing.description}</p>
      <p><strong>₹{listing.price} / night</strong></p>

      {user ? (
        <form onSubmit={handleBooking}>
          <h3>Book this stay</h3>
          <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />
          <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required />
          <button type="submit">Book Now</button>
          {message && <p>{message}</p>}
        </form>
      ) : (
        <p>Please log in to book this stay.</p>
      )}
    </div>
  );
}

export default ListingDetail;