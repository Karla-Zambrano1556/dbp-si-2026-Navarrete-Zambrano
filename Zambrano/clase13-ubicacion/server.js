const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
const lugares = [];
app.use(express.static('public'));
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
app.post('/lugares', (req, res) => {
    const { latitude, longitude } = req.body;

    const lugar = {
        latitude,
        longitude
    };

    lugares.push(lugar);

    res.json({
        mensaje: 'Lugar guardado correctamente',
        lugar
    });
});
app.get('/lugares', (req, res) => {
    res.json(lugares);
});