const express = require('express');
const app = express();
const PORT = 3000;

app.get('/mensaje', (req, res) => {

    res.json({

        mensaje: 'Hola desde el servidor'

    });

}); app.get('/mensaje2', (req, res) => {

    res.json({

        mensaje2: 'Zambrano Cevallos Karla Patricia, "DESARROLLO BASADO EN PLATAFORMA "B"'

    });

}); app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en

http://localhost:${PORT}`);
});