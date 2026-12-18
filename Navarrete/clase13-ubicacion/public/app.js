const UTM = [-1.0447, -80.4559]; // campus UTM (aprox.)
const info = document.getElementById('info');
const estado = document.getElementById('estado');
const boton = document.getElementById('ubicar');
const botonGuardar = document.getElementById('guardar');
let ultimaPosicion = null;

// 1. Mapa centrado en la UTM
const mapa = L.map('mapa').setView(UTM, 15);
const marcadoresGuardados = L.layerGroup().addTo(mapa);
const capa = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
L.tileLayer(capa, {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(mapa);

L.marker(UTM).addTo(mapa).bindPopup('UTM');

// 2. Ubicación del usuario
boton.addEventListener('click', () => {
    if (!('geolocation' in navigator)) {
        info.textContent = 'Geolocalización no disponible.';
        return;
    }
    info.textContent = 'Obteniendo ubicación...';
    const opciones = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };
    const seguimiento = navigator.geolocation.watchPosition(
        mostrarPosicion,
        mostrarError,
        opciones
    );
});

function mostrarPosicion(pos) {

    const { latitude, longitude, accuracy } = pos.coords;
    const yo = [latitude, longitude];
    ultimaPosicion = {
        latitud: latitude,
        longitud: longitude
    };
    L.marker(yo).addTo(mapa)
        .bindPopup('Usted está aquí').openPopup();
    L.circle(yo, { radius: accuracy }).addTo(mapa);
    mapa.setView(yo, 16);
    const km = (mapa.distance(yo, UTM) / 1000).toFixed(2);
    info.textContent = `Precisión: ${Math.round(accuracy)} m. ` +
        `Distancia a la UTM: ${km} km`;
}

function mostrarError(err) {
    const mensajes = {
        1: 'Permiso denegado por el usuario.',
        2: 'Ubicación no disponible.',
        3: 'Se agotó el tiempo de espera.'
    };
    info.textContent = mensajes[err.code];
}

// 3. Estado de la conexión
function actualizarConexion() {

    const enLinea = navigator.onLine;
    estado.textContent = enLinea ? 'En línea' : 'Sin conexión';
    estado.className = enLinea ? 'online' : 'offline';
}
window.addEventListener('online', actualizarConexion);
window.addEventListener('offline', actualizarConexion);
actualizarConexion();

// 4. Guardar lugar
botonGuardar.addEventListener('click', async () => {
    if (!ultimaPosicion) {
        info.textContent = 'Primero debe obtener su ubicación.';
        return;
    }
    try {
        const respuesta = await fetch('/lugares', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(ultimaPosicion)
        });
        const datos = await respuesta.json();
        info.textContent = datos.mensaje;
        cargarLugares();
    } catch (error) {
        info.textContent = 'Error al guardar el lugar.';
        console.error(error);
    }
});

// 5. Cargar lugares guardados
async function cargarLugares() {
    try {
        const respuesta = await fetch('/lugares');
        const lugares = await respuesta.json();
        marcadoresGuardados.clearLayers();
        lugares.forEach(lugar => {

            const coordenadas = [
                lugar.latitud,
                lugar.longitud
            ];

            L.marker(coordenadas)
                .bindPopup(`Lugar guardado ${lugar.id}`)
                .addTo(marcadoresGuardados);

        });
    } catch (error) {
        console.error('Error al cargar los lugares:', error);
    }
}
// Cargar los lugares al abrir la página
cargarLugares();
