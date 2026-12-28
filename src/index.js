const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.APP_PORT || 3000;

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'unl_user',
  password: process.env.DB_PASSWORD || 'unl_pass',
  database: process.env.DB_NAME || 'ape09_db'
});

app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS fecha_servidor');
    res.json({
      estado: 'ok',
      servicio: 'API APE 09 en contenedor Docker',
      fecha_bd: result.rows[0].fecha_servidor
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
