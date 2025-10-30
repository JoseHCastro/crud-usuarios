const express = require('express');
const router = express.Router();
const pool = require('./db');

// Crear usuario
router.post('/usuarios', async (req, res) => {
    const { nombre, correo } = req.body;
    const result = await pool.query(
        'INSERT INTO usuarios (nombre, correo) VALUES ($1, $2) RETURNING *',
        [nombre, correo]
    );
    res.json(result.rows[0]);
});

// Listar usuarios
router.get('/usuarios', async (req, res) => {
    const result = await pool.query('SELECT * FROM usuarios ORDER BY id ASC');
    res.json(result.rows);
});

// Actualizar usuario
router.put('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, correo } = req.body;
    await pool.query(
        'UPDATE usuarios SET nombre = $1, correo = $2 WHERE id = $3',
        [nombre, correo, id]
    );
    res.json({ mensaje: 'Usuario actualizado' });
});

// Eliminar usuario
router.delete('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    await pool.query('DELETE FROM usuarios WHERE id = $1', [id]);
    res.json({ mensaje: 'Usuario eliminado' });
});

module.exports = router;
