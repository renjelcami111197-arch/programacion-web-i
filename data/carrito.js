// Funciones normales para manejar el carrito.
export function dinero(numero) {
  return 'Bs ' + Number(numero).toLocaleString('es-BO', { maximumFractionDigits: 2 });
}


export function validarCarrito(guardado, productos) {
  const carrito = {};
  if (!guardado || typeof guardado !== 'object' || Array.isArray(guardado)) {
    return carrito;
  }
  for (const producto of productos) {
    const cantidad = guardado[producto.id];
    if (Number.isSafeInteger(cantidad) && cantidad > 0) {
      carrito[producto.id] = cantidad;
    }
  }
  return carrito;
}


export function sumarProducto(carrito, id) {
  const nuevo = Object.assign({}, carrito);
  if (nuevo[id] === undefined) {
    nuevo[id] = 1;
  } else {
    nuevo[id] = nuevo[id] + 1;
  }
  return nuevo;
}

export function quitarProducto(carrito, id) {
  const nuevo = Object.assign({}, carrito);
  if (nuevo[id] > 1) {
    nuevo[id] = nuevo[id] - 1;
  } else {
    delete nuevo[id];
  }
  return nuevo;
}

// Recorremos los productos y calculamos cantidad y total con un ciclo.
export function calcularCarrito(carrito, productos) {
  const lineas = [];
  let cantidad = 0;
  let total = 0;
  for (const producto of productos) {
    const unidades = carrito[producto.id];
    if (unidades > 0) {
      lineas.push({
        id: producto.id,
        nombre: producto.nombre,
        tienda: producto.tienda,
        precio: producto.precio,
        cantidad: unidades
      });
      cantidad = cantidad + unidades;
      total = total + producto.precio * unidades;
    }
  }
  return { lineas: lineas, cantidad: cantidad, total: total };
}

export function cargarCarrito(id, productos) {
  try {
    const texto = localStorage.getItem('feria-carrito-' + id);
    if (texto === null) {
      return {};
    }
    return validarCarrito(JSON.parse(texto), productos);
  } catch (error) {
    return {};
  }
}

export function guardarCarrito(id, carrito) {
  try {
    localStorage.setItem('feria-carrito-' + id, JSON.stringify(carrito));
  } catch (error) {
    // Si no hay almacenamiento, el carrito funciona mientras la página esté abierta.
  }
}

// Identificador compuesto: los productos de distintas tiendas pueden compartir ID.
export function claveProducto(puestoId, productoId) {
  return JSON.stringify([puestoId, productoId]);
}

export const CLAVE_CARRITO_GENERAL = 'feria-carrito-general-v1';

export function catalogoGeneral(puestos, productosPorPuesto) {
  const catalogo = [];
  for (const puesto of puestos) {
    for (const producto of productosPorPuesto[puesto.id] || []) {
      catalogo.push({ ...producto, id: claveProducto(puesto.id, producto.id), tienda: puesto.nombre });
    }
  }
  return catalogo;
}

// Recupera el carrito general o importa los antiguos carritos por tienda una sola vez.
export function cargarCarritoGeneral(puestos, productosPorPuesto, almacen) {
  try {
    const storage = almacen || localStorage;
    const catalogo = catalogoGeneral(puestos, productosPorPuesto);
    const texto = storage.getItem(CLAVE_CARRITO_GENERAL);
    if (texto !== null) {
      return validarCarrito(JSON.parse(texto), catalogo);
    }
    const seleccion = {};
    for (const puesto of puestos) {
      try {
        const anterior = storage.getItem('feria-carrito-' + puesto.id);
        if (anterior === null) continue;
        const valido = validarCarrito(JSON.parse(anterior), productosPorPuesto[puesto.id] || []);
        for (const id of Object.keys(valido)) {
          seleccion[claveProducto(puesto.id, id)] = valido[id];
        }
      } catch (error) {
        // Si un carrito antiguo está dañado, conservamos los demás.
      }
    }
    return seleccion;
  } catch (error) {
    return {};
  }
}

export function guardarCarritoGeneral(seleccion, almacen) {
  try {
    const storage = almacen || localStorage;
    storage.setItem(CLAVE_CARRITO_GENERAL, JSON.stringify(seleccion));
  } catch (error) {
    // El carrito continúa funcionando mientras la página permanezca abierta.
  }
}
