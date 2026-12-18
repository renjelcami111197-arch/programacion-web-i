// Datos del equipo y construcción del mensaje de solicitud.
export const integrantes = [
  { nombre: 'Michaels Jeferson Mendoza Zenteno', telefono: '73508242' },
  { nombre: 'Einar Amilkar Chauca Gironda', telefono: '77557929' },
  { nombre: 'Maria Camila Renjel Alafaro', telefono: '61131218' }
];

export function enlaceSolicitud(datos) {
  function texto(campo) {
    return String(datos[campo] || '').trim();
  }
  for (const campo of ['nombre', 'apellido', 'correo', 'puesto', 'cargo', 'empleados', 'sector']) {
    if (!texto(campo)) throw new Error('Completa todos los campos obligatorios.');
  }
  const persona = integrantes.find(p => p.telefono === texto('destino'));
  if (!persona) throw new Error('Selecciona un integrante del equipo.');
  if (texto('sector') === 'nuevo' && !texto('nuevoSector')) {
    throw new Error('Escribe el nombre del nuevo sector.');
  }
  const sector = texto('sector') === 'nuevo' ? texto('nuevoSector') + ' (sector nuevo)' : texto('sector');
  const mensaje = [
    'Hola, ' + persona.nombre + '. Quiero registrar mi tienda en la Feria 16 de Julio.',
    '',
    'Nombre: ' + texto('nombre'),
    'Apellido: ' + texto('apellido'),
    'Correo electrónico: ' + texto('correo'),
    'Nombre de la tienda: ' + texto('puesto'),
    'Cargo: ' + texto('cargo'),
    'Número de empleados: ' + texto('empleados'),
    'Sector: ' + sector,
    'Descripción: ' + (texto('descripcion') || 'No indicada'),
    '',
    'Gracias por revisar mi solicitud.'
  ].join('\n');
  return 'https://wa.me/591' + persona.telefono + '?text=' + encodeURIComponent(mensaje);
}
