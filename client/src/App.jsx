import Logo from './components/Logo';
import { Routes, Route, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ListingDetail from './pages/ListingDetail';
import Dashboard from './pages/Dashboard';

function App() {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 32px',
        background: '#0F3D3E',
      }}>
        <Logo />
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link to="/" style={{ color: '#FAF3EA', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" style={{ color: '#FAF3EA', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link>
              <button onClick={logout} style={{ background: '#E8553D', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 500 }}>
                Logout ({user.name})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: '#FAF3EA', textDecoration: 'none', fontWeight: 500 }}>Login</Link>
              <Link to="/signup" style={{ background: '#E8553D', color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '20px', fontWeight: 500 }}>Sign Up</Link>
            </>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/listing/:id" element={<ListingDetail />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;