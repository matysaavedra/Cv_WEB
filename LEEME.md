# CV web – cómo editar y publicar

## Estructura
- `index.html` → todo el contenido del CV. Buscá los comentarios `EDITAR` y los textos `[EJEMPLO]`.
- `css/styles.css` → estilos propios encima de Bootstrap 5 (el color principal está arriba de todo).
- `js/main.js` → tema claro/oscuro, animaciones, botón de copiar email.
- `js/proyectos.js` → **acá cargás tus proyectos**. Copiá el bloque de ejemplo y completalo. Si la lista está vacía se muestra "Próximamente".
- `docs/` → CV en PDF para el botón "Descargar CV".
- `img/` → foto (`foto.jpg`), imágenes de proyectos y el favicon.

## Publicar en Netlify Drop
1. Entrá a https://app.netlify.com/drop
2. Arrastrá **la carpeta `cv-web` entera** (no los archivos sueltos).
3. Para actualizar después: en tu sitio de Netlify, pestaña *Deploys*, arrastrás de nuevo la carpeta y conservás la misma URL.

Bootstrap, los íconos y la tipografía se cargan desde CDN, así que no hay que instalar nada.
