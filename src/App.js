import React from "react";
import { registerUser } from "./api";

function App() {

  const handleRegister = async () => {
    const data = await registerUser();
    console.log("REGISTER RESPONSE:", data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Afford Frontend Test</h2>

      <button onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}

export default App;