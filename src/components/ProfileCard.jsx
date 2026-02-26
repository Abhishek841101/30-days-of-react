import React from "react";
import "./ProfileCard.css";

function ProfileCard({ name, role, bio, onFollow }) {
  return (
    <div className="card">
      <h2>{name} 👋</h2>
      <h4>{role}</h4>
      <p>{bio}</p>
      <button onClick={onFollow}>Follow</button>
    </div>
  );
}

export default ProfileCard;