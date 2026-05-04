import { useState } from "react"; 

function Login({ onLogin }) { 
  const [usuario, setUsuario] = useState(""); 
  const [password, setPassword] = useState(""); 
  
  const handleLogin = (e) => { 
    e.preventDefault();   
   
   if (usuario === "admin" && password === "7777") {
      localStorage.setItem("token", "123");
      onLogin();
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="container">
        <h1 className="welcome">Bienvenido 👋</h1>
    <p className="subtitle">¿Qué haremos hoy?</p>

    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        placeholder="Usuario"
        onChange={(e) => setUsuario(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Contraseña"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button type="submit">Ingresar</button>
    </form>
    </div>
  );
}
export default Login;