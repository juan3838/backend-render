const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// 🔹 Conexión a la base de datos
// ⚠️ Acá poné los datos de tu hosting de MySQL / MariaDB / Postgres (Railway, PlanetScale, etc.)
const dbConfig = {
  host: process.env.DB_HOST || "dpg-d2rqi17fte5s7391tmn0-a",
  user: process.env.DB_USER || "zoom_times_db_user",
  password: process.env.DB_PASS || "LW6UwDsFwsNXyKmwFfClsjtM3Hh277k9",
  database: process.env.DB_NAME || "zoom_times_db",
  port: process.env.DB_PORT || "5432"
};

// Middlewares
app.use(cors());
app.use(express.json());

// 🔹 Endpoint: todas las noticias
app.get("/noticias", async (req, res) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.execute("SELECT id, titulo, contenido, fecha_publicacion, categoria FROM noticias ORDER BY fecha_publicacion DESC");
    await conn.end();
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo noticias" });
  }
});

// 🔹 Endpoint: noticia por ID
app.get("/noticias/:id", async (req, res) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.execute("SELECT * FROM noticias WHERE id = ?", [req.params.id]);
    await conn.end();

    if (rows.length === 0) {
      return res.status(404).json({ error: "Noticia no encontrada" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo noticia" });
  }
});

// 🔹 Servidor en marcha
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
