const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = 3000;

// CORS para permitir frontend en 5500
app.use(cors({
  origin: '*'  // si quieres restringir: 'http://127.0.0.1:5500'
}));

// Conexión con PostgreSQL en Docker
const pool = new Pool({
  user: 'admin',
  host: 'localhost',
  database: 'navidad_db',
  password: 'admin123',
  port: 5432
});

// Ruta API → devolver datos de la tabla "regalos"
app.get('/api/regalos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM regalos');
    res.json(result.rows);
  } catch (error) {
    console.error("Error consultando la tabla:", error);
    res.status(500).json({ error: "Error consultando la base de datos" });
  }
});

// Servir frontend desde ../frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
