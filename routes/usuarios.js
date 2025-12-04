const express = require('express');
const router = express.Router();
const Usuario = require('../models/usuario');

/* ===========================
      🔐 REGISTRO USUARIO
   =========================== */
router.post('/register', async (req, res) => {
  const { usuario, contrasena } = req.body;

  try {
    // VALIDAR CONTRASEÑA MÍNIMO 8 CARACTERES
    if (!contrasena || contrasena.length < 8) {
      return res.status(400).json({
        message: "La contraseña debe tener al menos 8 caracteres"
      });
    }

    // VERIFICAR SI YA EXISTE
    const existe = await Usuario.findOne({ usuario });
    if (existe) {
      return res.status(400).json({ message: "El usuario ya existe" });
    }

    // GUARDAR USUARIO
    await Usuario.create({ usuario, contrasena });

    return res.json({
      success: true,
      message: "Usuario creado correctamente"
    });

  } catch (err) {
    console.error("Error en /register:", err);
    return res.status(500).json({ message: "Error en el servidor" });
  }
});


/* ===========================
          🔓 LOGIN
   =========================== */
router.post('/login', async (req, res) => {
  console.log("📌 LLEGÓ AL LOGIN");
  console.log("📌 BODY RECIBIDO:", req.body);

  const { usuario, contrasena } = req.body;

  try {
    const user = await Usuario.findOne({ usuario });

    if (!user) {
      return res.status(401).json({ message: "Usuario no existe" });
    }

    if (user.contrasena !== contrasena) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    return res.json({ success: true, message: "Login correcto" });

  } catch (err) {
    console.error("Error en /login:", err);
    return res.status(500).json({ message: "Error en el servidor" });
  }
});

module.exports = router;
