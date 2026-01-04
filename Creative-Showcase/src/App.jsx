import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import PublicProfile from "./components/PublicProfile";

function App() {
  const [loggedUser, setLoggedUser] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("loggedUser");
    if (user) setLoggedUser(user);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login setLoggedUser={setLoggedUser} />} />
        <Route path="/dashboard" element={<Dashboard loggedUser={loggedUser} setLoggedUser={setLoggedUser} />} />
        <Route path="/profile/:username" element={<PublicProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
