const FullScreenLoader = () => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--gradient)',
      color: '#2d1b2e',
    }}
  >
      <div style={{ textAlign: 'center' }}>
        <div style={{ 
          fontSize: '2.5rem', 
          fontWeight: 700, 
          fontFamily: "'Playfair Display', serif",
          background: 'linear-gradient(135deg, #2d1b2e 0%, #a85d6f 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1rem'
        }}>Clarisse Sports</div>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>Loading your volleyball dashboard…</p>
    </div>
  </div>
);

export default FullScreenLoader;

