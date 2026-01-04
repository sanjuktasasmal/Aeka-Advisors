import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setLoggedUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[username] === password) {
      localStorage.setItem("loggedUser", username);
      setLoggedUser(username);
      navigate("/dashboard");
    } else alert("Invalid credentials");
  };

  return (
    <div className="auth">
      <h2>Login</h2>
      <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
     {/* Inside Login.jsx */}
      <button className="login-btn" onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
