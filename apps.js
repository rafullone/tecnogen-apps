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
tabs: ['Inicio', 'Reproductores', 'Colectas', 'Laboratorio', 'Procesamiento', 'Calidad seminal', 'Tanques y stock', 'Carga', 'Propietarios', 'Informes', 'Datos y Drive', 'Configuración'],
url: 'https://mscope-lab.pages.dev'
},
{
k: 'ro', cls: 'd-ro', name: 'Registro de Rodeo',
tabs: ['Buscar y ficha', 'Mapas', 'Manga', 'Servicios', 'Nacimientos', 'Rodeo', 'Revisión planillas', 'Carga', 'Actividad'],
url: 'https://registro-rodeo.pages.dev'
},
{
k: 'ad', cls: 'd-ad', name: 'Administración',
tabs: ['Resumen', 'Gastos e ingresos', 'Flujo de caja', 'Guías y hacienda', 'Personal', 'Tareas', 'Ajustes'],
url: 'https://administracion-tecnogen.pages.dev'
},
{
k: 'ad', cls: 'd-ro', name: 'Tareas y mantenimiento',
tabs: ['Tareas', 'Mapa Jerovia', 'Alambrados', 'Cañerías', 'Bebederos', 'Limpieza', 'Inventario'],
url: 'https://tareas-tecnogen.pages.dev'
}
];
