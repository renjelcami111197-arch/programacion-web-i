// JavaScript puro: comportamiento compartido entre las páginas HTML.
import { catalogo } from './data/catalogo.js';
import { dinero, validarCarrito, sumarProducto, quitarProducto, calcularCarrito, guardarCarritoGeneral, CLAVE_CARRITO_GENERAL } from './data/carrito.js';
import { enlaceSolicitud } from './data/contacto.js';

let seleccion = {};
try {
  seleccion = validarCarrito(JSON.parse(localStorage.getItem(CLAVE_CARRITO_GENERAL)), catalogo);
} catch (error) { /* Si el navegador no permite guardar, se usa memoria temporal. */ }
const dialogo = document.getElementById('carrito');
const lista = document.getElementById('lista');
const mensaje = document.getElementById('mensaje');
let temporizador;

function actualizarCarrito() {
  const carrito = calcularCarrito(seleccion, catalogo);
  document.getElementById('contador').textContent = carrito.cantidad;
  document.getElementById('total').textContent = dinero(carrito.total);
  document.getElementById('vaciar').disabled = carrito.cantidad === 0;
  lista.replaceChildren();
  if (carrito.lineas.length === 0) lista.textContent = 'Tu carrito está vacío.';
  for (const producto of carrito.lineas) {
    const fila = document.createElement('div');
    fila.className = 'linea';
    const datos = document.createElement('div');
    datos.textContent = producto.nombre;
    const origen = document.createElement('small');
    origen.className = 'origen-producto';
    origen.textContent = producto.tienda;
    const importe = document.createElement('small');
    importe.textContent = `${producto.cantidad} × ${dinero(producto.precio)} = ${dinero(producto.cantidad * producto.precio)}`;
    datos.append(origen, importe);
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'quitar';
    boton.textContent = 'Quitar uno';
    boton.addEventListener('click', () => {
      seleccion = quitarProducto(seleccion, producto.id);
      guardarYActualizar();
    });
    fila.append(datos, boton);
    lista.append(fila);
  }
}
function guardarYActualizar() {
  guardarCarritoGeneral(seleccion);
  actualizarCarrito();
}
function avisar(texto) {
  mensaje.textContent = texto;
  clearTimeout(temporizador);
  temporizador = setTimeout(() => { mensaje.textContent = ''; }, 2200);
}
for (const boton of document.querySelectorAll('[data-producto]')) {
  boton.addEventListener('click', () => {
    const id = boton.dataset.producto;
    if (!catalogo.some(p => p.id === id)) return;
    seleccion = sumarProducto(seleccion, id);
    guardarYActualizar();
    avisar('Producto añadido al carrito general');
  });
}
document.getElementById('abrir-carrito').addEventListener('click', () => {
  if (!dialogo.open) dialogo.showModal();
  mensaje.textContent = '';
});
document.getElementById('cerrar').addEventListener('click', () => dialogo.close());
document.getElementById('vaciar').addEventListener('click', () => {
  seleccion = {};
  guardarYActualizar();
});
// Actualiza también si el carrito cambia desde otra pestaña o se vuelve atrás.
function recuperarCarrito() {
  try { seleccion = validarCarrito(JSON.parse(localStorage.getItem(CLAVE_CARRITO_GENERAL)), catalogo); } catch (error) { return; }
  actualizarCarrito();
}
window.addEventListener('storage', evento => { if (evento.key === CLAVE_CARRITO_GENERAL) recuperarCarrito(); });
window.addEventListener('pageshow', evento => { if (evento.persisted) recuperarCarrito(); });
actualizarCarrito();

// Formulario de registro: el usuario revisa y envía el mensaje en WhatsApp.
const formulario = document.querySelector('.solicitud-puesto');
if (formulario) {
  const destino = formulario.elements.destino;
  const sector = formulario.elements.sector;
  const nuevoSector = formulario.elements.nuevoSector;
  const campoNuevo = document.getElementById('campo-sector-nuevo');
  const error = formulario.querySelector('.contacto-error');
  function actualizarDestino() {
    for (const boton of document.querySelectorAll('[data-destino]')) {
      const elegido = boton.dataset.destino === destino.value;
      boton.setAttribute('aria-pressed', String(elegido));
      boton.textContent = elegido ? 'Seleccionado' : 'Elegir integrante';
      boton.closest('.contacto-tarjeta').classList.toggle('seleccionado', elegido);
    }
  }
  function actualizarSector() {
    const nuevo = sector.value === 'nuevo';
    campoNuevo.hidden = !nuevo;
    nuevoSector.disabled = !nuevo;
    nuevoSector.required = nuevo;
  }
  for (const boton of document.querySelectorAll('[data-destino]')) {
    boton.addEventListener('click', () => { destino.value = boton.dataset.destino; actualizarDestino(); });
  }
  destino.addEventListener('change', actualizarDestino);
  sector.addEventListener('change', actualizarSector);
  actualizarDestino();
  actualizarSector();
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    try {
      const url = enlaceSolicitud(Object.fromEntries(new FormData(formulario)));
      error.hidden = true;
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (e) {
      error.textContent = e.message;
      error.hidden = false;
    }
  });
}
