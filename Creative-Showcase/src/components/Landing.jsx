import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Landing() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const allImages = JSON.parse(localStorage.getItem("images")) || {};
    let combined = [];
    Object.values(allImages).forEach((arr) => combined.push(...arr));
    combined = combined.sort(() => 0.5 - Math.random()).slice(0, 12);
    setImages(combined);
  }, []);

  return (
    <div>
      <header className="landing-header">
  <h1 className="gradient-text">Artist Gallery</h1>

  <div className="landing-buttons">
    <Link to="/login" className="login-btn">
      Login
    </Link>

    <Link to="/signup" className="signup-btn">
      Sign Up
    </Link>
  </div>
    </header>

      <div className="gallery">
        {images.map((img, i) => (
          <div className="card" key={i}>
            <img src={img} alt="art" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Landing;
