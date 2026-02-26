import React, { useState } from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const [followers, setFollowers] = useState(0);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleFollow = () => {
    setFollowers(followers + 1);
  };

  return (
    <div className={`app ${theme}`}>
      <h1>Day 2 - Advanced Props & State Practice 🚀</h1>

      <ProfileCard
        name="Abhishek Kumar"
        role="Future Full Stack Developer"
        bio={`Followers: ${followers}`}
        onFollow={handleFollow}
      />

      <button className="theme-btn" onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default App;