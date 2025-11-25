import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/nasa")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial", color: "white" }}>
      <h1>NASA Picture of the Day 🚀</h1>

      {!data ? (
        <p>Cargando...</p>
      ) : (
        <div>
          <h2>{data.title}</h2>
          <img
            src={data.url}
            alt="NASA APOD"
            style={{ width: "400px", borderRadius: "10px" }}
          />
          <p style={{ maxWidth: "600px" }}>{data.explanation}</p>
        </div>
      )}
    </div>
  );
}

export default App;
