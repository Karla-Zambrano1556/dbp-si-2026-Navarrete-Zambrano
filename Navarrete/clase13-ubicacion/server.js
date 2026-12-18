const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.static('public'));
let lugares = [];

// Ruta POST para guardar lugares
app.post('/lugares', (req, res) => {
    const { latitud, longitud } = req.body;
    if (typeof latitud !== 'number' ||
        typeof longitud !== 'number' ||
        !Number.isFinite(latitud) ||
        !Number.isFinite(longitud) ||
        latitud < -90 || latitud > 90 ||
        longitud < -180 || longitud > 180) {

        return res.status(400).json({
            mensaje: 'Las coordenadas no son válidas.'
        });
    }
    const nuevoLugar = {
        id: lugares.length + 1,
        latitud,
        longitud
    };
    lugares.push(nuevoLugar);
    res.json({
        mensaje: 'Lugar guardado correctamente.',
        lugar: nuevoLugar
    });
});


// Ruta GET para consultar lugares
app.get('/lugares', (req, res) => {
    res.json(lugares);
});


app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});