import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogo } from '../data/catalogo.js';
import { validarCarrito, sumarProducto, quitarProducto, calcularCarrito, guardarCarritoGeneral, CLAVE_CARRITO_GENERAL } from '../data/carrito.js';
import { integrantes, enlaceSolicitud } from '../data/contacto.js';

test('177 productos y claves únicas de 15 tiendas', () => {
  assert.equal(catalogo.length, 177);
  assert.equal(new Set(catalogo.map(p => p.id)).size, 177);
  assert.equal(new Set(catalogo.map(p => p.tienda)).size, 15);
});
test('Carrito de varias tiendas: cantidad y total', () => {
  const a = catalogo[0]; const b = catalogo.find(p => p.tienda !== a.tienda);
  let c = sumarProducto({}, a.id); c = sumarProducto(c, a.id); c = sumarProducto(c, b.id);
  const r = calcularCarrito(c, catalogo);
  assert.equal(r.cantidad, 3); assert.equal(r.lineas.length, 2); assert.equal(r.total, 2*a.precio+b.precio);
  c = quitarProducto(c, a.id); assert.equal(calcularCarrito(c, catalogo).cantidad, 2);
  c = quitarProducto(c, a.id); assert.equal(calcularCarrito(c, catalogo).lineas.length, 1);
  assert.equal(calcularCarrito({}, catalogo).total, 0);
});
test('Persistencia simulada y rechazo de datos inválidos', () => {
  const m = new Map(); const storage = {setItem:(k,v)=>m.set(k,v),getItem:k=>m.get(k)??null};
  const id = catalogo[0].id; const c = sumarProducto({}, id);
  guardarCarritoGeneral(c, storage); assert.deepEqual(validarCarrito(JSON.parse(storage.getItem(CLAVE_CARRITO_GENERAL)), catalogo), c);
  assert.deepEqual(validarCarrito({[id]:-1, desconocido:4}, catalogo), {});
  guardarCarritoGeneral({},storage); assert.equal(storage.getItem(CLAVE_CARRITO_GENERAL), '{}');
});
const datos = {nombre:'Ana',apellido:'Prueba',correo:'ana@example.com',puesto:'Tienda de prueba',cargo:'Propietario/a',empleados:'2 a 5',sector:'Ropa',destino:integrantes[0].telefono};
test('Solicitud de WhatsApp para cada integrante (sin enviar mensajes)', () => {
  for (const persona of integrantes) {
    const url = new URL(enlaceSolicitud({...datos,destino:persona.telefono}));
    assert.equal(url.origin,'https://wa.me'); assert.equal(url.pathname,'/591'+persona.telefono);
    assert.ok(url.searchParams.get('text').includes('Tienda de prueba'));
  }
});
test('Nuevo sector y validación de campos de contacto', () => {
  assert.ok(new URL(enlaceSolicitud({...datos,sector:'nuevo',nuevoSector:'Mascotas'})).searchParams.get('text').includes('Mascotas (sector nuevo)'));
  assert.throws(()=>enlaceSolicitud({...datos,sector:'nuevo',nuevoSector:''}));
  assert.throws(()=>enlaceSolicitud({...datos,nombre:' '}));
  assert.throws(()=>enlaceSolicitud({...datos,destino:'no válido'}));
});
