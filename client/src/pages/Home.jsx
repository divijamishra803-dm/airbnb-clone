import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function Home() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    api.get('/listings').then((res) => setListings(res.data));
  }, []);

  return (
    <div style={{ padding: '40px 32px' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '24px' }}>Available Stays</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
        {listings.map((listing) => (
          <Link
            key={listing._id}
            to={`/listing/${listing._id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div style={{
              background: '#F5E6D3',
              borderRadius: '16px',
              padding: '20px',
              transition: 'transform 0.15s ease',
              border: '1px solid rgba(15,61,62,0.1)',
            }}>
              <div style={{
                width: '100%',
                height: '140px',
                borderRadius: '10px',
                background: '#0F3D3E',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FAF3EA',
                fontFamily: 'Fraunces, serif',
                fontSize: '14px',
                letterSpacing: '1px',
              }}>
                {listing.location.toUpperCase()}
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>{listing.title}</h3>
              <p style={{ margin: '0 0 8px', color: '#1F2A2E', opacity: 0.7, fontSize: '14px' }}>{listing.location}</p>
              <p style={{ margin: 0, fontWeight: 600, color: '#E8553D' }}>₹{listing.price} <span style={{ fontWeight: 400, color: '#1F2A2E', opacity: 0.7 }}>/ night</span></p>
            </div>
          </Link>
        ))}
      </div>
      {listings.length === 0 && <p style={{ opacity: 0.6 }}>No stays available yet.</p>}
    </div>
  );
}

export default Home;