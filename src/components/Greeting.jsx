import React, { useState } from "react";

function Greeting({ name }) {
  const [role, setRole] = useState("Frontend Learner");
  const [darkMode, setDarkMode] = useState(false);

  const toggleRole = () => {
    setRole(role === "Frontend Learner" 
      ? "Future React Developer 🚀" 
      : "Frontend Learner");
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const cardStyle = {
    background: darkMode ? "#1e1e1e" : "#ffffff",
    color: darkMode ? "#ffffff" : "#333",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "350px",
    margin: "50px auto",
    transition: "0.3s ease"
  };

  const buttonStyle = {
    padding: "10px 15px",
    margin: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    background: "#4f46e5",
    color: "white",
    fontWeight: "bold"
  };

  return (
    <div style={cardStyle}>
      <h2>Hello, {name} 👋</h2>
      <p>I am a <strong>{role}</strong></p>

      <button style={buttonStyle} onClick={toggleRole}>
        Change Role
      </button>

      <button style={buttonStyle} onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default Greeting;