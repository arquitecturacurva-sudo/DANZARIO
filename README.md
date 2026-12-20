# Luna Carrasco — prototipo

Link en bio mobile-first con React, TypeScript y Vite. Sin backend, cuentas, almacenamiento ni IA real. Contenido en español, columna de hasta 480 px y asistente simulado. Dirección visual editorial Y2K / pop glam, con crema, rosa, fucsia y negro.

## Correr localmente

Requiere Node.js 22.18+ (recomendado Node 24 LTS) y npm.

```sh
npm install
npm run dev
```

Abre la URL que imprime Vite. Para generar y revisar el sitio estático:

```sh
npm run build
npm run preview
npm test
```

## Contenido, links y horarios

La información está organizada en tres bloques:

1. **Base permanente:** `src/data/luna.ts` contiene la propuesta integral, los seis ejes de desarrollo, seis clases mensuales, preguntas frecuentes, políticas, perfil y contenido visual. `src/data/faq.ts` organiza los criterios de respuesta.
2. **Campaña temporal:** `src/data/campaign.ts` contiene el nombre, periodo, sede, días (`days`), turnos (`schedules`, con hora y nivel), inicio, tarifas y ventanas de preventa. Para una nueva convocatoria, sustituye `activeCampaign` sin reescribir la base permanente. La tarjeta principal, la sección de inversión y las respuestas del chat reutilizan ese objeto. Precios en céntimos de PEN; fechas ISO `AAAA-MM-DD` y límites de preventa inclusivos según `America/Lima`.
3. **Información privada de inscripción:** el número de Yape y los comprobantes no están incluidos en el código público de la aplicación. Se comunican por el formulario oficial o directamente con Luna al avanzar con la inscripción. Ocultar un dato con CSS o un desplegable no lo vuelve privado.

La convocatoria configurada es **enero de 2027**, inicio martes 12 de enero, martes y jueves en Garage Studio, Av. San Martín 209, Barranco. Hay dos turnos: **7:30 a 8:30 p. m. — All Levels Introductorio** y **8:30 a 9:30 p. m. — All Levels Retador**, con seis clases al mes. Las tarifas S/160, S/170 y S/190 tienen audiencia y fechas propias y se muestran junto a los pasos de inscripción. Son datos de esa campaña: no se reutilizan para clases privadas, sueltas ni para una convocatoria posterior. No hay disponibilidad en tiempo real. Una vez pasado el mes de la campaña, el motor deja de ofrecer sus fechas y tarifas como vigentes.

No se ha especificado una tarifa para alumnas actuales entre el 6 y el 31 de diciembre: el motor no les asigna automáticamente la preventa para alumnas nuevas. Se muestran las ventanas documentadas y se deriva cualquier caso particular a Luna. Tampoco se conserva la preventa por llenar el formulario si el pago ocurre después de su plazo.

El bloque de la edición anterior de julio se retiró de la página. El chatbot conserva sus datos únicamente para identificar consultas históricas y evitar confundirlos con la campaña vigente. Las clases sueltas se presentan como servicio, con consulta de próximas fechas y sin anunciar una fecha pasada. TikTok queda como «Próximamente» hasta completar su URL.

Servicios actuales: Taller Coreográfico · Verano 2027 (con «Bailar, sentir, crecer, ser tú»), clases privadas, clases sueltas e Inside Session. Las descripciones explican la experiencia y cómo participar. Inside Session combina coaching y movimiento con mayor énfasis en coaching; Uno a uno + Coaching no se ofrece todavía. Las reservas privadas siguen coordinándose con Luna hasta recibir acceso a su calendario; no se ha implementado un sistema de reservas.

### Inscripciones y condiciones

`luna.enrollment.conditions` contiene las condiciones del Taller Coreográfico, agrupadas en cinco desplegables dentro de «Inscripción y condiciones del taller», en la propia tarjeta del servicio. Allí se reúnen tarifas, pasos de inscripción y condiciones, sin repetirlas como sección general. La base nueva añade congelamiento médico sustentado de máximo un mes para el mes inmediatamente siguiente, tolerancia excepcional de 5 a 10 minutos y cierre del ingreso a los 30 minutos. Los casos médicos y las excepciones se derivan a Luna. Se mantiene el plazo confirmado de pago como máximo una semana antes del inicio; las tarifas promocionales tienen además sus propios vencimientos. Las condiciones de los otros servicios quedan pendientes de definición.

El chatbot presenta primero el Taller y ofrece «Conocer la experiencia» o «Quiero inscribirme». Los seis pasos compartidos por la página y el chat están en `luna.enrollment.steps`: completar datos, indicar participación previa, elegir horario, revisar la información de pago, pagar y adjuntar el comprobante en el formulario, y aceptar los términos. La inscripción se confirma tras verificar el pago. No pide datos personales, médicos ni archivos por chat, ni comprueba pagos o reserva vacantes. **La inscripción abre el formulario oficial de 2027** configurado en `activeCampaign.formUrl`, con el enlace actualizado que termina en `viewform?usp=header`. Luna sigue atendiendo dudas y casos particulares. Para cambiar el formulario, sustituye esa URL HTTPS; si se deja `null`, el chat vuelve a derivar a Luna. No reutilices el formulario histórico de julio para enero.

Las tarjetas abren cada reel en Instagram. /api/reels lee A1:E4 de la pestaña Reels. La portada de Drive de la columna E es opcional y tiene prioridad sobre la imagen local asociada al enlace del reel. Si Sheets no responde se usa la selección local de src/data/luna.ts. La conversación solo vive en memoria y se pierde al recargar.

La sección de colaboraciones tiene un contacto específico para marcas, workshops, eventos y producciones. «Bailamos sin fronteras» está preparada por separado y se muestra al configurar el enlace directo de suscripción en `luna.instagramSubscription`; no se sustituye por el perfil general.

### Testimonios

El carrusel lee [Sheet1](https://docs.google.com/spreadsheets/d/1HmoyMNdt7aL3FzMUGehBCieaK0qwcpRGthqfIG8Dgz8/edit#gid=0) directamente. Conserva las preguntas de C2 y D2. Las filas 3 a 8 definen el orden. Cada fila necesita nombre y apellido en C, testimonio en D y, opcionalmente, enlace de archivo de Google Drive en E. La foto debe admitir lectura con enlace. Si falta o falla, se muestran las iniciales. Las filas incompletas y las respuestas posteriores quedan fuera. Revisa la selección si ordenas o insertas filas.

El servidor devuelve el nombre completo, el texto y la miniatura de la foto, sin fechas. La hoja original admite lectura anónima con enlace. Verifica el consentimiento antes de publicar.

Vite y Vercel sirven /api/testimonials desde api/testimonials.ts. Tras editar, recarga una vez actualizadas las cachés de Google y de la web. La compilación genera testimonios.json con las filas públicas. Solo se consulta si falla la API. Para retirar un testimonio también del respaldo, vuelve a desplegar tras editar la hoja.

## Fotos y colores

1. Copia fotos optimizadas WebP/AVIF a `public/img/`.
2. En `luna.images.avatar`, `luna.images.workshop` y `luna.reels[n].image` coloca rutas como `/img/luna.webp`. El componente `Img` conserva el gradiente si no hay ruta o la imagen falla. Ajusta el texto alternativo al contenido real de cada foto en `App.tsx`; usa vacío en imágenes decorativas.
3. Cambia los tokens `--cream`, `--pink`, `--hot-pink`, `--red`, `--lilac` y `--ink` en `src/styles/index.css`. El bloque `.ohf.luna-theme` adapta las variables del sistema Open Higgsfield. `luna.visual` contiene los textos decorativos editables.

Las fuentes del moodboard —Archivo Black, Bodoni Moda, Manrope y Caveat— se sirven localmente desde paquetes npm. La portada y los avatares utilizan los dos PNG aportados por el usuario, copiados a `public/img/`. Los recortes son CSS y se aplican solo a esos archivos de referencia; una foto nueva vuelve al comportamiento normal de `Img`. Los reels siguen siendo ejemplos identificados. Para publicación, sustituir los montajes de referencia por fotografías individuales optimizadas. No se usan los PNG de productos de la carpeta raíz.

### Open Higgsfield

El repositorio solicitado está clonado en `.tools/open-higgsfield` (ignorado por Git). Su `src/openhiggsfield/openhiggsfield.css` se conservó en `src/styles/openhiggsfield.css` y se importa antes del tema de Luna. La web utiliza el ámbito `.ohf` y sus controles `.ohf-chip`, `.ohf-input`, `.ohf-icon-btn` y `.ohf-btn-accent`. La copia local permite que `npm install && npm run dev` funcione sin descargar el repositorio ni configurar una API. Ver [procedencia y decisiones visuales](docs/diseno-editorial.md).

No se ejecutó generación de imágenes ni se introdujeron credenciales: el usuario indicó que no tiene una clave de plataforma. La clave solo sería necesaria para generar recursos desde el estudio; no se necesita para el CSS o la web de Luna.

## Conectar un LLM más adelante

La UI solo consume `getReply(message): Promise<Reply>` de `src/chatbot/engine.ts`. Reemplaza el motor mock por una llamada a un endpoint propio que devuelva `{ text, action?: { label, href } }`. Mantén las claves del proveedor en el servidor; nunca en Vite, el navegador ni variables `VITE_*`. El backend futuro debe validar el mensaje y la salida, restringir los enlaces de acciones a destinos permitidos, limitar solicitudes y utilizar una base de conocimiento aprobada con derivación a Luna si faltan datos. El panel ya maneja espera y errores.

## Accesibilidad y verificación

Dialog nativo con foco modal, cierre con Escape, retorno del foco y scroll interno; controles con nombres accesibles, foco visible, respuestas anunciadas, carrusel por teclado y movimiento reducido. El prototipo no envía mensajes automáticamente: WhatsApp se abre para que la persona revise y envíe.

Ejecuta `npm run build` antes de `npm test`. Las pruebas cubren bienvenida integral, campaña reemplazable, separación de datos permanentes, fechas inclusivas de preventa en Lima, campañas vencidas, privacidad del bundle, enlace definitivo pendiente, estados de pago, políticas y derivación. La meta es Lighthouse móvil >90: medir sobre `npm run preview`, porque el servidor de desarrollo incluye herramientas de Vite. No confundir esa meta con un resultado medido; el rendimiento cambia con fotos, hosting y red.

Las pruebas del motor cubren ambos horarios y niveles, sustitución de turnos al cambiar de campaña, ocultación de campañas vencidas, los seis pasos de inscripción, selección del formulario oficial y la alternativa a WhatsApp si falta el enlace. En la revisión móvil anterior se comprobó la bienvenida desde el primer párrafo, ambos caminos iniciales, las tarifas de enero y el cierre con Escape con retorno del foco; sin desbordamiento horizontal a 320 y 390 px ni errores de consola observados. Lighthouse queda pendiente de medición. La conversación solo se conserva en memoria de la pestaña.

## Para producción

### GitHub y Vercel

Repositorio de publicación: [arquitecturacurva-sudo/DANZARIO](https://github.com/arquitecturacurva-sudo/DANZARIO), rama `main`. `vercel.json` declara Vite, instalación con `npm ci`, compilación con `npm run build` y salida `dist`. El proyecto Vercel indicado por el usuario es `danzario`, en `curvas-projects-299d745e`; su integración Git debe apuntar a esta rama, con la raíz del repositorio como Root Directory. Al hacer push, Vercel realizará su despliegue automático si esa integración está activa. No se necesitan variables de entorno ni una clave de Higgsfield para servir esta web.

Se conserva `noindex, nofollow` porque el contenido mantiene elementos de prototipo. Los archivos de referencia locales, los PDF de trabajo, `.tools`, `.verification`, `.vercel` y `node_modules` quedan fuera de Git. Los recursos usados por la página sí se incluyen en `public/`.

La propuesta de verificación asistida de yapeos y posterior automatización mediante pasarela está en [docs/plan-verificacion-yape.md](docs/plan-verificacion-yape.md). Es un plan: todavía no se habilitaron cobros ni se conectaron servicios de pagos.

Configurar dominio y hosting HTTPS; incorporar analítica con la privacidad correspondiente; validar horarios, sedes, cupos, precios y testimonios; añadir fotos reales y enlaces de TikTok/reels; publicar formulario de inscripción con tratamiento de datos; integrar un chatbot con IA a través de backend seguro si se desea. En `index.html`, sustituir el Open Graph de referencia por una imagen final con URL absoluta, añadir `og:url` y canonical con el dominio real y retirar `noindex, nofollow` después de aprobar el contenido.

```text
src/
  components/  # UI, imágenes, carrusel, chat e iconos
  data/        # Contenido editable y base de conocimiento
  chatbot/     # Contrato Reply, motor mock y pruebas
  styles/      # Sistema visual y responsive
public/img/    # Fotos reemplazables y Open Graph de referencia
```
