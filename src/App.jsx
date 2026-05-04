import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Login from './pages/login.jsx'
import Gastos from './pages/Gastos.jsx'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
  <>
    <div className="navbar">
      <h2>Control de Gastos </h2>

      <button
        className="logout-btn"
        onClick={() => setIsAuthenticated(false)}
      >
        Cerrar sesión
      </button>
    </div>

    <Gastos />
  </>
);
}


export default App;
