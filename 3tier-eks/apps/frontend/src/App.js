import React, { useEffect, useState } from "react";

function App() {
  const [msg, setMsg] = useState("Loading...");

  useEffect(() => {
    fetch("/api").then(r => r.text()).then(setMsg);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>3 Tier App - Frontend</h1>
      <p>Backend says: {msg}</p>
    </div>
  );
}

export default App;
