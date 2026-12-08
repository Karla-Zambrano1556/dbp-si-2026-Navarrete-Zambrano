const express = require('express');
const app = express();
const PORT = 3000;
// Permite recibir datos en formato JSON
app.use(express.json());
// Publica los archivos de la carpeta public
app.use(express.static('public'));
// "Base de datos" temporal
let productos = [
    { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computadoras' },
    { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
    { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];
let siguienteId = 4;
// Aquí se agregarán las rutas (Partes 2 a 4)
// Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos);
});
// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    res.json(producto);
});
// Obtener un producto por su nombre
app.get('/buscar', (req, res) => {
    const nombre = req.query.nombre;

    if (!nombre) {
        return res.status(400).json({
            error: 'Debe proporcionar un nombre para buscar'
        });
    }

    const resultados = productos.filter(p =>
        p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    res.json(resultados);
});
// Crear un producto nuevo
app.post('/productos', (req, res) => {
    const { nombre, precio, categoria } = req.body;
    if (!nombre || precio === undefined || !categoria) {
        return res.status(400).json({
            error: 'Nombre, precio y categoría son obligatorios'
        });
    }
    if (isNaN(Number(precio)) || Number(precio) <= 0) {
        return res.status(400).json({
            error: 'El precio debe ser un número válido y no negativo'
        });
    }
    const nuevo = {
        id: siguienteId++,
        nombre,
        precio: Number(precio),
        categoria
    };
    productos.push(nuevo);
    res.status(201).json(nuevo);
});
// Actualizar un producto
app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    if (precio !== undefined &&
        (isNaN(Number(precio)) || Number(precio) <= 0)) {
        return res.status(400).json({
            error: 'El precio debe ser un número válido y no negativo'
        });
    }
    const { nombre, precio, categoria } = req.body;
    if (nombre !== undefined) producto.nombre = nombre;
    if (precio !== undefined) producto.precio = Number(precio);
    if (categoria !== undefined) producto.categoria = categoria;
    res.json(producto);
});
// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const existe = productos.some(p => p.id === id);
    if (!existe) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    productos = productos.filter(p => p.id !== id);
    res.json({ mensaje: 'Producto eliminado' });
});
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});