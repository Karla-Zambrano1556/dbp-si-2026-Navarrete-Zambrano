const UTM = [-1.0447, -80.4559]; // campus UTM (aprox.)
const info = document.getElementById('info');
const estado = document.getElementById('estado');
const boton = document.getElementById('ubicar');
const guardar = document.getElementById('guardar');
let seguimiento = null; // identifica el seguimiento
// actualiza el marcador y círculo
let marcadorUsuario = null;
let circuloUsuario = null;
// 1. Mapa centrado en la UTM
const mapa = L.map('mapa').setView(UTM, 15);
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
    if (seguimiento !== null) {
        return;
    }
    info.textContent = 'Obteniendo ubicación...';
    const opciones = {
        enableHighAccuracy: true, timeout: 10000, maximumAge: 0
    };
    seguimiento = navigator.geolocation.watchPosition(
        mostrarPosicion, mostrarError, opciones);
});
function mostrarPosicion(pos) {
    const { latitude, longitude, accuracy } = pos.coords;
    const yo = [latitude, longitude];
    if (marcadorUsuario === null) {
        marcadorUsuario = L.marker(yo).addTo(mapa);
        circuloUsuario = L.circle(yo, { radius: accuracy }).addTo(mapa);
    } else {
        marcadorUsuario.setLatLng(yo);
        circuloUsuario.setLatLng(yo);
        circuloUsuario.setRadius(accuracy);
    }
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
//4. Guardar lugar
guardar.addEventListener('click', () => {
    if (marcadorUsuario === null) {
        info.textContent = 'Primero debes obtener tu ubicación.';
        return;
    }
    const posicion = marcadorUsuario.getLatLng();
    fetch('/lugares', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            latitude: posicion.lat,
            longitude: posicion.lng
        })
    })
        .then(response => response.json())
        .then(data => {
            info.textContent = data.mensaje;
        })
        .catch(error => {
            info.textContent = 'Error al guardar el lugar.';
            console.error(error);
        });
});
//5. Mostrar lugares
function mostrarLugares() {
    fetch('/lugares')
        .then(response => response.json())
        .then(data => {
            data.forEach(lugar => {
                const posicion = [
                    lugar.latitude,
                    lugar.longitude
                ];

                L.marker(posicion).addTo(mapa)
                    .bindPopup('Lugar guardado');
            });
        })
        .catch(error => {
            console.error('Error al obtener lugares:', error);
        });
}
mostrarLugares();