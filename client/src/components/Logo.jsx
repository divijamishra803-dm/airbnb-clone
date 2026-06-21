import logoImg from '../assets/airbnb-logo.png';

function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <img src={logoImg} alt="Logo" style={{ height: '60px', width: 'auto', objectFit: 'contain', borderRadius: '8px' }} />
    </div>
  );
}

export default Logo;