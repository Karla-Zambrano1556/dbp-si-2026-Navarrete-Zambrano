const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const buscar = document.getElementById('buscar');

// GET: obtiene y muestra los productos
async function cargarProductos() {
    const nombre = buscar.value.trim();

    let url = '/productos';

    if (nombre !== '') {
        url = '/buscar?nombre=' + encodeURIComponent(nombre);
    }

    const respuesta = await fetch(url);
    const productos = await respuesta.json();
    lista.innerHTML = '';

    if (productos.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No se encontraron productos';
        lista.appendChild(li);
    }

    productos.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `${p.id} - ${p.nombre}: $${p.precio} - Categoría: ${p.categoria}`;

        // Crear botón eliminar
        const boton = document.createElement('button');
        boton.textContent = 'Eliminar';
        boton.className = 'btn-eliminar';

        // Evento del botón eliminar
        boton.addEventListener('click', () => {
            eliminarProducto(p.id);
        });

        li.appendChild(boton);
        lista.appendChild(li);
    });
}

// Buscar productos mientras se escribe
buscar.addEventListener('input', () => {
    cargarProductos();
});

// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const respuesta = await fetch('/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nombre: document.getElementById('nombre').value,
            precio: document.getElementById('precio').value,
            categoria: document.getElementById('categoria').value
        })
    });

    // Validar la respuesta del servidor
    if (!respuesta.ok) {
        const datos = await respuesta.json();
        alert(datos.error);
        return;
    }

    formulario.reset();
    buscar.value = '';
    cargarProductos();
});

// DELETE: elimina un producto
async function eliminarProducto(id) {

    if (!confirm('¿Deseas eliminar este producto?')) {
        return;
    }

    const respuesta = await fetch('/productos/' + id, {
        method: 'DELETE'
    });

    if (!respuesta.ok) {
        const datos = await respuesta.json();
        alert(datos.error);
        return;
    }

    alert('Producto eliminado correctamente');
    cargarProductos();
}

cargarProductos();