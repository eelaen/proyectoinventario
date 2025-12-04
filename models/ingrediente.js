const mongoose = require('mongoose');
const IngredienteSchema = new mongoose.Schema(
  {
    imagen: { type: String, default: "" },
    nombreingrediente: { type: String, required: true },
    cantidad: { type: Number, required: true, default: 0 },
    fechacompra: { type: String, default: "" },
    fechacaducidad: { type: String, default: "" },
    costo: { type: Number, required: true, default: 0 },
    fechacreacion: { type: String, default: "" },
    fechaactualizacion: { type: String, default: "" }
  },
  {
    versionKey: false  
  }
);


module.exports = mongoose.model('Ingredientes', IngredienteSchema);
