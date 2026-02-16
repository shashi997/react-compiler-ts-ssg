const TestPage = () => {
  return (
    <div style={{ 
      padding: '2rem', 
      textAlign: 'center', 
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '0 auto',
      minHeight: '100vh',
      background: '#1a1a2e',
      color: '#ffffff'
    }}>
      <h1 style={{ color: '#ffffff', marginBottom: '1rem' }}>🧪 Test Page</h1>
      <p style={{ fontSize: '1.1rem', color: '#cccccc' }}>
        This is a simple minimal UI test page.
      </p>
      <div style={{ 
        marginTop: '2rem', 
        padding: '2rem', 
        background: '#16213e', 
        borderRadius: '10px',
        border: '2px solid #0f3460'
      }}>
        <p style={{ color: '#ffffff', fontSize: '1.2rem', fontWeight: 'bold' }}>
          ✅ Everything is working!
        </p>
      </div>
    </div>
  );
};

export default TestPage;
