const mongoose = require('mongoose');

const OrdenSchema = new mongoose.Schema(
  {
    imagen: { type: String, default: "" },
    nombrepedido: { type: String, required: true },
    nombrecliente: { type: String, required: true },
    nombrerecoge: { type: String, default: "" },
    tamanoencargo: { type: String, default: "" },
    estadopedido: { type: String, default: "En proceso" },
    telefonocliente: { type: String, default: "" },
    telefonorecoge: { type: String, default: "" },
    fechaentrega: { type: String, default: "" },
    horaentrega: { type: String, default: "" },
    precioventa: { type: Number, required: true, default: 0 },

    fechacreacion: { type: String, default: "" },
    fechaactualizacion: { type: String, default: "" }
  },
  {
    versionKey: false  
  }
);


module.exports = mongoose.model('Orden', OrdenSchema);
