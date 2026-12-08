const express = require('express');
const app = express();
const port = 3000;

// Esto permite recibir los datos en formato JSON
app.use(express.json());

// Esto publicará los archivos de la carpeta public
app.use(express.static('public'));

// Base de datos temporal
let productos = [
    { id: 1, nombre: "Laptop", precio: 850, categoria: "Computadoras" },
    { id: 2, nombre: "Mouse", precio: 15, categoria: "Accesorios" },
    { id: 3, nombre: "Teclado", precio: 25, categoria: "Accesorios" }
];

let siguienteId = 4;

// Lista de los productos
app.get('/productos', (req, res) => {
    res.json(productos);
});

// Obtener un producto por su ID
app.get('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (producto) {
        res.json(producto);
    } else {
        res.status(404).json({ error: "Producto no encontrado" });
    }
});

// Crear un nuevo producto
app.post('/productos', (req, res) => {
    console.log('Body recibido en POST:', req.body);

    const { nombre, precio, categoria } = req.body || {};
    const precioNumero = Number(precio);

    if (!nombre || !categoria || precio === undefined || precio === '') {
        return res.status(400).json({ error: "Nombre, precio y categoria son requeridos" });
    }

    if (!Number.isFinite(precioNumero) || precioNumero < 0 ||
        precio === null || typeof precio === 'boolean' ||
        String(precio).trim() === '' || Array.isArray(precio)) {
        return res.status(400).json({ error: "El precio debe ser un número válido y no negativo" });
    }

    const nuevo = {
        id: siguienteId++,
        nombre: String(nombre).trim(),
        precio: precioNumero,
        categoria: String(categoria).trim()
    };

    productos.push(nuevo);
    res.status(201).json(nuevo);
});

// Actualizar un producto
app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    const { nombre, precio, categoria } = req.body || {};

    if (precio !== undefined) {
        const precioNumero = Number(precio);

        if (!Number.isFinite(precioNumero) || precioNumero < 0 ||
            precio === null || typeof precio === 'boolean' ||
            String(precio).trim() === '' || Array.isArray(precio)) {
            return res.status(400).json({ error: "El precio debe ser un número válido y no negativo" });
        }

        producto.precio = precioNumero;
    }

    if (nombre !== undefined) {
        producto.nombre = String(nombre).trim();
    }

    if (categoria !== undefined) {
        producto.categoria = String(categoria).trim();
    }

    res.json(producto);
});

// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const existe = productos.some(p => p.id === id);

    if (!existe) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    productos = productos.filter(p => p.id !== id);
    res.json({ message: "Producto eliminado" });
});

// Buscar productos por su nombre
app.get('/buscar', (req, res) => {
    const nombre = req.query.nombre || '';

    const resultado = productos.filter(p =>
        p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    res.json(resultado);
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});