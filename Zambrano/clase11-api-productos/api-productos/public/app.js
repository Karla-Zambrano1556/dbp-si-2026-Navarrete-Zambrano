const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
// GET: obtiene y muestra los productos
async function cargarProductos() {
    const respuesta = await fetch('/productos');
    const productos = await respuesta.json();
    lista.innerHTML = '';
    productos.forEach(p => {
        const li = document.createElement('li');
        const informacion = document.createElement('span');
        li.textContent = `${p.id} - ${p.nombre}: $${p.precio} - Categoría: ${p.categoria}`;
        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.classList.add('eliminar');
        botonEliminar.addEventListener('click', async () => {
            const respuesta = await fetch(`/productos/${p.id}`, {
                method: 'DELETE'
            });

            if (respuesta.ok) {
                cargarProductos();
            }
        });
        li.appendChild(informacion);
        li.appendChild(botonEliminar);

        lista.appendChild(li);
    });
}
// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch('/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nombre: document.getElementById('nombre').value,
            precio: document.getElementById('precio').value,
            categoria: document.getElementById('categoria').value
        })
    });
    formulario.reset();
    cargarProductos();
});
cargarProductos();