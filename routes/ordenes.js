const express = require('express');
const router = express.Router();
const Orden = require('../models/orden');

// FUNCIONES DE VALIDACIÓN
function esFechaValida(fecha) {
  const d = new Date(fecha);
  return !isNaN(d.getTime());
}

function esHoraValida(hora) {
  return /^\d{1,2}:\d{2}$/.test(hora);
}

function esTelefonoValido(tel) {
  return /^[0-9]{8}$/.test(tel);
}

// GET todas las ordenes
router.get('/', async (req, res) => {
  try {
    const datos = await Orden.find().sort({ fechacreacion: -1 });
    res.json(datos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET una orden por ID
router.get('/:id', async (req, res) => {
  try {
    const dato = await Orden.findById(req.params.id);
    if (!dato) return res.status(404).json({ mensaje: 'No encontrado' });
    res.json(dato);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST crear orden con validaciones
router.post('/', async (req, res) => {
  try {
    const {
      nombrepedido,
      nombrecliente,
      precioventa,
      telefonocliente,
      telefonorecoge,
      fechaentrega,
      horaentrega,
      estadopedido
    } = req.body;

    // 1) Validaciones obligatorias
    if (!nombrepedido || nombrepedido.trim() === "") {
      return res.status(400).json({ error: "El nombre del pedido es obligatorio" });
    }

    if (!nombrecliente || nombrecliente.trim() === "") {
      return res.status(400).json({ error: "El nombre del cliente es obligatorio" });
    }

    if (precioventa === undefined || Number(precioventa) <= 0) {
      return res.status(400).json({ error: "El precio de venta debe ser mayor que 0" });
    }

    // 2) Validación de teléfonos (si vienen)
    if (telefonocliente && !esTelefonoValido(telefonocliente)) {
      return res.status(400).json({ error: "El teléfono del cliente debe tener 8 dígitos" });
    }

    if (telefonorecoge && !esTelefonoValido(telefonorecoge)) {
      return res.status(400).json({ error: "El teléfono de quien recoge debe tener 8 dígitos" });
    }

    // 3) Validación de fecha y hora
    if (fechaentrega && !esFechaValida(fechaentrega)) {
      return res.status(400).json({ error: "Formato de fecha de entrega no válido (YYYY-MM-DD)" });
    }

    if (horaentrega && !esHoraValida(horaentrega)) {
      return res.status(400).json({ error: "La hora debe tener formato HH:MM" });
    }

    // 4) Validación de estado
    const estadosValidos = ["En proceso", "Completado", "Cancelado"];
    if (estadopedido && !estadosValidos.includes(estadopedido)) {
      return res.status(400).json({ error: "Estado inválido" });
    }

    // CREAR
    const nueva = await Orden.create({
      imagen: req.body.imagen ?? "",
      nombrepedido,
      nombrecliente,
      nombrerecoge: req.body.nombrerecoge ?? "",
      tamanoencargo: req.body.tamanoencargo ?? "",
      estadopedido: estadopedido ?? "En proceso",
      telefonocliente: telefonocliente ?? "",
      telefonorecoge: telefonorecoge ?? "",
      fechaentrega: fechaentrega ?? "",
      horaentrega: horaentrega ?? "",
      precioventa: precioventa,
      fechacreacion: new Date().toISOString(),
      fechaactualizacion: new Date().toISOString()
    });

    res.status(201).json(nueva);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT actualizar orden con validaciones
router.put('/:id', async (req, res) => {
  try {
    const {
      nombrepedido,
      nombrecliente,
      precioventa,
      telefonocliente,
      telefonorecoge,
      fechaentrega,
      horaentrega,
      estadopedido
    } = req.body;

    // VALIDACIONES
    if (nombrepedido !== undefined && nombrepedido.trim() === "") {
      return res.status(400).json({ error: "El nombre del pedido no puede estar vacío" });
    }

    if (nombrecliente !== undefined && nombrecliente.trim() === "") {
      return res.status(400).json({ error: "El nombre del cliente no puede estar vacío" });
    }

    if (precioventa !== undefined && Number(precioventa) < 0) {
      return res.status(400).json({ error: "El precio no puede ser negativo" });
    }

    if (telefonocliente && !esTelefonoValido(telefonocliente)) {
      return res.status(400).json({ error: "El teléfono del cliente debe tener 8 dígitos" });
    }

    if (telefonorecoge && !esTelefonoValido(telefonorecoge)) {
      return res.status(400).json({ error: "El teléfono de quien recoge debe tener 8 dígitos" });
    }

    if (fechaentrega && !esFechaValida(fechaentrega)) {
      return res.status(400).json({ error: "Formato de fecha inválido" });
    }

    if (horaentrega && !esHoraValida(horaentrega)) {
      return res.status(400).json({ error: "La hora debe tener formato HH:MM" });
    }

    const estadosValidos = ["En proceso", "Completado", "Cancelado"];
    if (estadopedido && !estadosValidos.includes(estadopedido)) {
      return res.status(400).json({ error: "Estado inválido" });
    }

    // ACTUALIZAR
    const actualizado = await Orden.findByIdAndUpdate(
      req.params.id,
      {
        imagen: req.body.imagen ?? "",
        nombrepedido,
        nombrecliente,
        nombrerecoge: req.body.nombrerecoge ?? "",
        tamanoencargo: req.body.tamanoencargo ?? "",
        estadopedido: estadopedido ?? "",
        telefonocliente: telefonocliente ?? "",
        telefonorecoge: telefonorecoge ?? "",
        fechaentrega: fechaentrega ?? "",
        horaentrega: horaentrega ?? "",
        precioventa: precioventa,
        fechaactualizacion: new Date().toISOString()
      },
      { new: true }
    );

    res.json(actualizado);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE eliminar orden
router.delete('/:id', async (req, res) => {
  try {
    await Orden.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Orden eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
