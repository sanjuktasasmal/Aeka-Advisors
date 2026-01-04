import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function PublicProfile() {
  const { username } = useParams();
  const [images, setImages] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("images")) || {};
    setImages(data[username] || []);
  }, [username]);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>{username}'s Public Profile</h2>
      <div className="gallery" style={{ columnCount: 3, columnGap: "10px" }}>
        {images.length === 0 && <p>No images</p>}
        {images.map((img, i) => (
          <div key={i} style={{ breakInside: "avoid", marginBottom: "10px", background: "#fff", padding: "5px", borderRadius: "8px" }}>
            <img src={img} alt="art" style={{ width: "100%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PublicProfile;
