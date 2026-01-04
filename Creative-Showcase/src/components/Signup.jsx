import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!username || !password) return alert("Fill all fields");
    const users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[username]) return alert("User exists");
    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup success");
    navigate("/login");
  };

  return (
    <div className="auth">
      <h2>Sign Up</h2>
      <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      {/* Inside Signup.jsx */}
     <button className="signup-btn" onClick={handleSignup}>Sign Up</button>
    </div>
  );
}

export default Signup;
