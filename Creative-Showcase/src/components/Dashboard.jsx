import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard({ loggedUser, setLoggedUser }) {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (!loggedUser) navigate("/login");
    const data = JSON.parse(localStorage.getItem("images")) || {};
    setImages(data[loggedUser] || []);
  }, [loggedUser, navigate]);

  const uploadImage = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const data = JSON.parse(localStorage.getItem("images")) || {};
      const userImgs = data[loggedUser] || [];
      const updated = [...userImgs, reader.result];
      data[loggedUser] = updated;
      localStorage.setItem("images", JSON.stringify(data));
      setImages(updated);
    };
    reader.readAsDataURL(file);
  };

  const deleteImage = (index) => {
    const data = JSON.parse(localStorage.getItem("images")) || {};
    data[loggedUser].splice(index, 1);
    localStorage.setItem("images", JSON.stringify(data));
    setImages([...data[loggedUser]]);
  };


  
  const clearAllImages = () => {
  const confirmDelete = window.confirm(
    "This will delete ALL users and ALL images permanently. Continue?"
  );

  if (!confirmDelete) return;

  // Clear everything from localStorage
  localStorage.clear();

  // Reset state
  setImages([]);
  setLoggedUser(null);

  // Redirect to login
  navigate("/login");

  alert("All users and all images have been deleted!");
};


  const logout = () => {
    localStorage.removeItem("loggedUser");
    setLoggedUser(null);
    navigate("/login");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2 className="dashboard-title"> {loggedUser}'s Dashboard</h2>

      {/* Upload Input */}
      <input className="upload-hint" type="file" onChange={(e) => uploadImage(e.target.files[0])} style={{ margin: "10px 0", padding: "10px" }} />

      {/* Clear & Logout Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button className="clear" onClick={clearAllImages}>Clear All Images</button>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

      {/* Gallery */}
      <div className="gallery">
        {images.length === 0 && <p>No images uploaded</p>}
        {images.map((img, i) => (
          <div className="card" key={i}>
            <img src={img} alt="art" />
            <button onClick={() => deleteImage(i)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
