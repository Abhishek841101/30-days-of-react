


import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="container">
      <h1>🚀 Day 3 - React Calculator</h1>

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
    </div>
  );
}

export default App;