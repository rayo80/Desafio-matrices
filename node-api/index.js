const express = require('express');
const cors = require('cors');
const statsRoutes = require('./routes/stats.routes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Inyección de Rutas (El Main queda súper limpio)
app.use('/api', statsRoutes);

// Endpoint de comprobación de salud
app.get('/api/health', (req, res) => {
    res.send('Node.js API is running perfectly!');
});

// Puerto e inicialización
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
    console.log(`Servidor Node.js corriendo en el puerto ${PORT}`);
});
