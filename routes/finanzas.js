const express = require("express");
const router = express.Router();

const Orden = require("../models/orden");
const Ingrediente = require("../models/ingrediente");

// GET /finanzas
router.get("/", async (req, res) => {
  try {
    // TOTAL VENDIDO (solo pedidos completados)
    const ordenesCompletadas = await Orden.find({ estadopedido: "Completado" });
    const totalVendido = ordenesCompletadas.reduce((suma, orden) => suma + orden.precioventa, 0);

    // TOTAL EN PROCESO (pendientes o en proceso)
    const ordenesEnProceso = await Orden.find({
      estadopedido: { $in: ["En proceso", "Pendiente"] }
    });
    const totalEnProceso = ordenesEnProceso.reduce((suma, orden) => suma + orden.precioventa, 0);

    // COSTO INVENTARIO
    const ingredientes = await Ingrediente.find();
    const costoInventario = ingredientes.reduce(
      (total, ing) => total + ing.cantidad * ing.costo,
      0
    );

    // GANANCIA ESTIMADA (simple: 30% del total vendido)
    const gananciaEstimada = totalVendido * 0.30;

    return res.json({
      totalVendido,
      totalEnProceso,
      costoInventario,
      gananciaEstimada
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener finanzas" });
  }
});

module.exports = router;
