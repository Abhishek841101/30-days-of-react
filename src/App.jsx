// import React, { useState, useEffect } from "react";
// import "./App.css";

// function App() {
//   const [input, setInput] = useState("");
//   const [history, setHistory] = useState([]);
//   const [darkMode, setDarkMode] = useState(false);

//   const handleClick = (value) => {
//     setInput((prev) => prev + value);
//   };

//   const clearInput = () => {
//     setInput("");
//   };

//   const calculate = () => {
//     try {
//       const result = Function(`return ${input}`)();
//       setHistory([...history, `${input} = ${result}`]);
//       setInput(result.toString());
//     } catch {
//       setInput("Error");
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
//       setInput((prev) => prev + e.key);
//     }
//     if (e.key === "Enter") calculate();
//     if (e.key === "Backspace") setInput((prev) => prev.slice(0, -1));
//   };

//   useEffect(() => {
//     window.addEventListener("keydown", handleKeyPress);
//     return () => window.removeEventListener("keydown", handleKeyPress);
//   });

//   return (
//     <div className={darkMode ? "app dark" : "app"}>
//       <h1>🚀Day03 Advanced React Calculator</h1>

//       <button className="mode-btn" onClick={() => setDarkMode(!darkMode)}>
//         {darkMode ? "Light Mode" : "Dark Mode"}
//       </button>

//       <div className="calculator">
//         <input type="text" value={input} readOnly />

//         <div className="buttons">
//           {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+"] 
//             .map((btn) => (
//               <button key={btn} onClick={() => handleClick(btn)}>
//                 {btn}
//               </button>
//             ))}

//           <button className="equal" onClick={calculate}>=</button>
//           <button className="clear" onClick={clearInput}>C</button>
//         </div>
//       </div>

//       <div className="history">
//         <h3>History</h3>
//         {history.length === 0 && <p>No calculations yet</p>}
//         {history.map((item, index) => (
//           <p key={index}>{item}</p>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;


// day4




import React, { useState, useRef, useEffect } from "react";
import CustomInput from "./components/CustomInput";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [animate, setAnimate] = useState(false);

  const ageRef = useRef();  //used refs to directly access DOM elements without needing state updates
  const passwordRef = useRef();  // used password ref to focus on password input when validation fails

  useEffect(() => {
    setAnimate(true);
  }, []);

  const validate = () => {
    let newErrors = {};

    if (!email.includes("@")) {
      newErrors.email = "Enter valid email";
    }

    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      passwordRef.current.focus();
    }

    if (!ageRef.current.value) {
      newErrors.age = "Age is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Login Successful 🚀");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, sans-serif",
        position: "relative",
      }}
    >
      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          height: "100%",
          width: "100%",
          background:
            "linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.6))",
        }}
      />

      {/* Glass Card */}
      <div
        style={{
          position: "relative",
          width: "400px",
          padding: "40px",
          borderRadius: "20px",
          backdropFilter: "blur(20px)",
          background: "rgba(255,255,255,0.08)",
          color: "white",
          boxShadow: "0 15px 40px rgba(0,0,0,0.6)",
          transform: animate
            ? "translateY(0px) scale(1)"
            : "translateY(-60px) scale(0.9)",
          opacity: animate ? 1 : 0,
          transition: "all 0.8s ease",
          animation: "float 4s ease-in-out infinite",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "25px",
            fontWeight: "bold",
            letterSpacing: "1px",
          }}
        >
          Welcome Back 👋
        </h1>

        <form onSubmit={handleSubmit}>
          <CustomInput
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <CustomInput
            ref={passwordRef}
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <div style={{ marginBottom: "15px" }}>
            <input
              type="number"
              placeholder="Enter Age"
              ref={ageRef}
              style={{
                padding: "12px",
                width: "100%",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                outline: "none",
              }}
            />
            {errors.age && (
              <p style={{ color: "#ff4d4d", marginTop: "5px" }}>
                {errors.age}
              </p>
            )}
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background:
                "linear-gradient(45deg, #ff512f, #dd2476)",
              border: "none",
              color: "white",
              fontWeight: "bold",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              fontSize: "16px",
              letterSpacing: "1px",
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "scale(1.08)";
              e.target.style.boxShadow =
                "0 0 20px rgba(255,81,47,0.8)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "none";
            }}
          >
            LOGIN
          </button>
        </form>
      </div>

      {/* Floating Animation */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </div>
  );
}

export default App;