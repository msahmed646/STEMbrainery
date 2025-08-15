import React, { useState } from "react";

export default function Dashboard() {
  const SUPERADMIN_PASSWORD = "MyPassword123"; // 🔒 Hardcoded password

  const [enteredPassword, setEnteredPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  const handleLogin = () => {
    if (enteredPassword === SUPERADMIN_PASSWORD) {
      setAuthenticated(true);
    } else {
      alert("Incorrect password!");
    }
  };

  if (!authenticated) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Superadmin Login</h2>
        <input
          type="password"
          placeholder="Enter password"
          value={enteredPassword}
          onChange={(e) => setEnteredPassword(e.target.value)}
          style={{ padding: "0.5rem", margin: "1rem" }}
        />
        <br />
        <button onClick={handleLogin} style={{ padding: "0.5rem 1rem" }}>
          Login
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Superadmin Dashboard</h1>
      <p>Welcome, you are now authenticated as Superadmin!</p>
      {/* Your dashboard UI goes here */}
    </div>
  );
}
