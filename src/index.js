const express = require('express');
const bodyParser = require('body-parser');
const rutas = require('./routes');
const pool = require('./db');

const app = express();
app.use(bodyParser.json());
app.use('/api', rutas);

app.listen(process.env.PORT || 3000, async () => {
  console.log(`Servidor ejecutándose en el puerto ${process.env.PORT}`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id SERIAL PRIMARY KEY,
      nombre VARCHAR(100),
      correo VARCHAR(100) UNIQUE
    );
  `);
  console.log('Tabla de usuarios verificada.');
});
