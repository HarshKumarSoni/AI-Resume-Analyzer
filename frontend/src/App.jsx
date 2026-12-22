import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Connecting to backend...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/test")
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Backend connection error:", error);
        setMessage("Unable to connect to backend!");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>AI Resume Analyzer</h1>
      <h2>Backend Connection Test</h2>

      <p>{message}</p>

      {loading && <p>Please wait...</p>}
    </div>
  );
}

export default App;