/* Tecnogen Apps · lista de apps del portal
   TECNOGEN GANADERA S.A. · Criadores de Genética Bovina por Excelencia · Asunción, Paraguay

   Para sumar una app nueva: copiá un bloque { ... }, cambiá el nombre, las pestañas y la dirección.
   - k: ícono ('ms' microscopio, 'ro' Brahman, 'ad' planilla). Si ponés otro, se muestra el de planilla.
   - cls: color de la tarjeta ('d-ms' azul, 'd-ro' verde, 'd-ad' gris).
   - url: dirección de la app. Vacío = botón «Próximamente».
   Nada de usuarios ni correos acá: esta página es pública. */
window.TG_APPS = [
  {
    k: 'ms', cls: 'd-ms', name: 'MScope Lab',
    tabs: ['Toros', 'Colectas', 'Evaluación', 'Tanques y stock', 'Informes', 'Configuración'],
    url: 'https://script.google.com/macros/s/AKfycbx4LZ_HxXk0YlrHs3W057KJR7gJuR-E1PI3y_5LVIvqJJMM9ijjAGW7MIjJRBwXP-Y/exec'
  },
  {
    k: 'ro', cls: 'd-ro', name: 'Registro de Rodeo',
    tabs: ['Rodeo', 'Manga', 'Servicios', 'Carga', 'Actividad'],
    url: 'https://registro-rodeo.pages.dev'
  },
  {
    k: 'ad', cls: 'd-ad', name: 'Administración',
    tabs: ['Resumen', 'Gastos e ingresos', 'Flujo de caja', 'Guías y hacienda', 'Personal', 'Tareas', 'Ajustes'],
    url: ''
  }
];
