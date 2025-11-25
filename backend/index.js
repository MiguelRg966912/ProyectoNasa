import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();

app.use(cors());

app.get("/api/nasa", async (req, res) => {
  try {
    const key = "DEMO_KEY"; // Reemplaza con tu API key si quieres
    const url = `https://api.nasa.gov/planetary/apod?api_key=${key}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.json({ error: "Error al obtener datos de NASA" });
  }
});

app.listen(3000, () => {
  console.log("Servidor ejecutándose en http://localhost:3000");
});
