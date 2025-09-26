import { useEffect } from "react";

function App() {
  useEffect(() => {
    // Redirect to the standalone HTML game
    window.location.href = '/index.html';
  }, []);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      fontSize: '1.5rem'
    }}>
      Redirecting to Maze Runner game...
    </div>
  );
}

export default App;