# Tecnogen Apps

TECNOGEN GANADERA S.A. · Criadores de Genética Bovina por Excelencia · Asunción, Paraguay

Portal público que reúne las apps de Tecnogen. Solo muestra el nombre de cada app, sus pestañas y el botón para abrirla; cada app pide su propio inicio de sesión de Google.

- `index.html`: la página.
- `apps.js`: la lista de apps. **Para sumar una app nueva o cambiar una dirección, se edita solo este archivo.** Cloudflare Pages publica solo al guardar.

No poner usuarios, correos ni datos internos en este repositorio: la página es pública.

## Menú lateral

`menu.js` agrega a cualquier app un botón con la lista de apps. Se suma con una línea antes de `</body>`:

```html
<script src="https://tecnogen-apps.pages.dev/menu.js" data-actual="Nombre exacto en apps.js"></script>
```
