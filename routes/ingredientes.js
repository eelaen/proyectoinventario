const express = require('express');
const router = express.Router();
const Ingrediente = require('../models/ingrediente');

// GET
router.get('/', async (req, res) => {
  try {
    const datos = await Ingrediente.find().sort({ nombreingrediente: 1 });
    res.json(datos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST (con validaciones)
router.post("/", async (req, res) => {
  try {
    const { nombreingrediente, cantidad, costo, fechacompra, fechacaducidad } = req.body;

    // VALIDACIONES
    if (!nombreingrediente || nombreingrediente.trim() === "") {
      return res.status(400).json({ error: "El nombre del ingrediente es obligatorio" });
    }

    if (cantidad === undefined || Number(cantidad) <= 0) {
      return res.status(400).json({ error: "La cantidad debe ser mayor que 0" });
    }

    if (costo === undefined || Number(costo) <= 0) {
      return res.status(400).json({ error: "El costo debe ser mayor que 0" });
    }

    if (fechacompra && fechacaducidad) {
      const compra = new Date(fechacompra);
      const caduca = new Date(fechacaducidad);

      if (caduca < compra) {
        return res.status(400).json({ error: "La fecha de caducidad no puede ser antes de la fecha de compra" });
      }
    }

    // Guardado
    const nuevo = new Ingrediente({
      ...req.body,
      fechacreacion: new Date().toISOString(),
      fechaactualizacion: new Date().toISOString()
    });

    await nuevo.save();
    res.status(201).json(nuevo);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al guardar ingrediente" });
  }
});


// PUT (con validaciones)
router.put('/:id', async (req, res) => {
  try {
    const { nombreingrediente, cantidad, costo, fechacompra, fechacaducidad } = req.body;

    // VALIDACIONES antes de actualizar
    if (nombreingrediente !== undefined && nombreingrediente.trim() === "") {
      return res.status(400).json({ error: "El nombre del ingrediente no puede estar vacío" });
    }

    if (cantidad !== undefined && Number(cantidad) < 0) {
      return res.status(400).json({ error: "La cantidad no puede ser negativa" });
    }

    if (costo !== undefined && Number(costo) < 0) {
      return res.status(400).json({ error: "El costo no puede ser negativo" });
    }

    if (fechacompra && fechacaducidad) {
      const compra = new Date(fechacompra);
      const caduca = new Date(fechacaducidad);

      if (caduca < compra) {
        return res.status(400).json({ error: "La fecha de caducidad no puede ser antes de la fecha de compra" });
      }
    }

    const actualizado = await Ingrediente.findByIdAndUpdate(
      req.params.id,
      {
        imagen: req.body.imagen ?? "",
        nombreingrediente,
        cantidad,
        fechacompra: fechacompra ?? "",
        fechacaducidad: fechacaducidad ?? "",
        costo,
        fechaactualizacion: new Date().toISOString()
      },
      { new: true }
    );

    res.json(actualizado);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Ingrediente.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
