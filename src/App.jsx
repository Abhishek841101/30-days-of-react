import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      const result = Function(`return ${input}`)();
      setHistory([...history, `${input} = ${result}`]);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  const handleKeyPress = (e) => {
    if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
      setInput((prev) => prev + e.key);
    }
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") setInput((prev) => prev.slice(0, -1));
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  });

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>🚀Day03 Advanced React Calculator</h1>

      <button className="mode-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="calculator">
        <input type="text" value={input} readOnly />

        <div className="buttons">
          {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+"] 
            .map((btn) => (
              <button key={btn} onClick={() => handleClick(btn)}>
                {btn}
              </button>
            ))}

          <button className="equal" onClick={calculate}>=</button>
          <button className="clear" onClick={clearInput}>C</button>
        </div>
      </div>

      <div className="history">
        <h3>History</h3>
        {history.length === 0 && <p>No calculations yet</p>}
        {history.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );
}

export default App;