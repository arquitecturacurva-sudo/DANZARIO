# Luna — dirección editorial y Open Higgsfield

Referencias: moodboard de marca y flyer de enero de 2027 proporcionados por el usuario.

## Aplicación visual

- Crema `#F5EBDD`, fucsia `#F51B85`, rosa `#F7A5C8`, rojo `#D92336`, lila `#C9B6EB` y negro `#111111`.
- Archivo Black para impacto, Bodoni Moda para títulos editoriales, Manrope para información y Caveat para el acento manuscrito.
- Portada con fotografía en blanco y negro, nombre de gran escala, nota de papel rosa y estrellas. Tarjetas con bordes finos, sombras desplazadas y superficies crema/rosa/negro.
- Columna de máximo 480 px, foco visible, controles táctiles, animaciones breves y movimiento reducido.
- El contenido de campaña, la bienvenida integral y la privacidad de pagos permanecen separados del diseño. El formulario oficial se enlaza desde la tarjeta del taller y desde el chat.

## Uso concreto del repositorio

Repositorio: [wide-trace/open-higgsfield](https://github.com/wide-trace/open-higgsfield).

Revisión descargada: `b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf`.

Clon de trabajo: `.tools/open-higgsfield`. No se modificó el repositorio clonado. El archivo señalado por el usuario, `src/openhiggsfield/openhiggsfield.css`, está copiado en `src/styles/openhiggsfield.css`, conservando su cabecera original. Esta hoja se importa desde `src/main.tsx` antes de `src/styles/index.css`.

El ámbito `.ohf` aporta el sistema base, los estados de controles y variables. `.ohf.luna-theme` sustituye los colores del estudio y la fuente UI por la identidad de Luna. Los chips, el campo del chat, el control de cierre y el CTA principal utilizan clases del repositorio. Las reglas editoriales son propias de `index.css`. Para actualizar la copia, revisar los cambios del upstream, reemplazar la hoja y repetir la comprobación del chat, foco, diálogos y responsive.

La web mantiene React + TypeScript + Vite. No se migró a Next.js, no se conectó la API de generación y no se colocó una clave en la aplicación pública. El usuario confirmó que no dispone de una clave; usar el CSS no la requiere. No se generaron fotos ni se gastaron créditos.

## Imágenes y reemplazo

`public/img/luna-moodboard.png` conserva el moodboard aportado; se usa un encuadre de su retrato para el avatar. `public/img/luna-enero-reference.png` conserva el flyer aportado; la portada muestra la zona de la fotografía con recorte CSS. No se alteró la identidad de la persona ni se fabricaron fotografías. Los recortes dependen del atributo `data-reference` de `Img`, por lo que una ruta de foto nueva vuelve a `object-fit: cover` sin aplicar el encuadre del montaje.

## Verificación

Compilación y 16 pruebas del chatbot aprobadas. En navegador: portada y chat con el tema nuevo; enlace oficial correcto desde ambos; cierre por Escape; ancho mínimo de 320 px sin desbordamiento horizontal y columna de 480 px en escritorio. No se observaron errores de consola. Lighthouse no se midió en esta revisión.
