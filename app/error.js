'use client';

export default function Error({ error, reset }) {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Something went wrong!</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>{error?.message || 'An error occurred'}</p>
      <button
        onClick={() => reset()}
        style={{ 
          padding: '0.75rem 1.5rem', 
          background: '#0070f3', 
          color: 'white', 
          border: 'none',
          borderRadius: '0.5rem',
          cursor: 'pointer'
        }}
      >
        Try again
      </button>
    </div>
  );
}
