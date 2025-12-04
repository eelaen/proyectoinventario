require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// CORS COMPLETO PARA FLUTTER WEB
app.use(cors({
  origin: "*",
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: "Content-Type,Authorization"
}));

app.use(express.json());

// Rutas
app.use('/ingredientes', require('./routes/ingredientes'));
app.use('/ordenes', require('./routes/ordenes'));
app.use('/finanzas', require('./routes/finanzas'));
app.use('/usuarios', require('./routes/usuarios'));



app.get('/', (req, res) => {
  res.send("API Repostería funcionando");
});

// Conexión MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB conectado ");

    // ESCUCHAR EN TODAS LAS IP
    app.listen(process.env.PORT, "0.0.0.0", () =>
      console.log(`API corriendo en http://0.0.0.0:${process.env.PORT}`)
    );
  })
  .catch(err => console.error("Error al conectar MongoDB:", err));
