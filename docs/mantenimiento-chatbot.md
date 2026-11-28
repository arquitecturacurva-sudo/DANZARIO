# Mantenimiento del chatbot del Taller Coreográfico

Actualizado con el documento de Luna y la precisión del usuario del 28 de noviembre de 2026.

## Qué se editó

- Bienvenida con propuesta de valor antes de la pregunta: baile, expresión, confianza, presencia, sensualidad y conexión personal.
- Dos caminos iniciales: conocer la experiencia o inscribirse. El chat no se abre automáticamente ni interrumpe la navegación.
- Base permanente con las seis dimensiones del taller, All Levels, seis clases al mes, recomendaciones de ropa/agua y políticas ampliadas.
- Campaña de enero de 2027 independiente y respuestas temporales generadas a partir de ella.
- Derivación a Luna para inscripción, situaciones médicas, excepciones, falta de disponibilidad y preguntas no contempladas.
- Eliminación del número de Yape de la interfaz y del bundle. El chat no recoge ni procesa comprobantes.

## Cambiar la campaña

Edita `activeCampaign` en `src/data/campaign.ts`. El periodo usa `AAAA-MM`; nombre, sede, horario e inicio deben corresponder a esa misma edición. Cada tarifa incluye audiencia (`current`, `new` o `all`), importe en céntimos, fecha de inicio, fecha final inclusiva o `null` y una etiqueta legible con sus fechas. Actualiza ambas representaciones al cambiar una ventana. `formUrl` contiene el enlace definitivo HTTPS del formulario de la campaña; usa `null` si aún no hay uno.

Las respuestas del chatbot y la tarjeta principal de la página usan la misma campaña. `permanentFaq` conserva las respuestas que no dependen del periodo. Para evitar descuentos inventados, la orientación de tarifas devuelve `null` cuando no hay una tarifa documentada para esa alumna y esa fecha. No autentica la condición de alumna actual ni fija el precio de una inscripción real.

Las tres tarifas configuradas corresponden exclusivamente a enero de 2027. En particular, la ventana de S/170 es para alumnas nuevas; no se extiende por defecto a las actuales después del 5 de diciembre. Las promociones no se mantienen por solicitar el cupo si el pago se hace fuera de su ventana. La fecha se interpreta en Lima.

Al pasar el mes de una campaña, el chat deriva a Luna en las consultas temporales. La página sigue mostrando el contenido editorial configurado: debe actualizarse al cambiar la convocatoria. Una base permanente, un precio conocido o un formulario accesible no prueban que existan vacantes.

## Datos privados y confirmación

El usuario compartió el formulario definitivo «💗 INSCRIPCIÓN · TALLER COREOGRÁFICO 2027», comprobado en navegador. El botón «Ir al formulario oficial» lo ofrece al avanzar con la inscripción. No se completó ni se envió el formulario durante la verificación. Si se elimina el enlace de configuración, «Pedir el formulario a Luna» sigue siendo la alternativa por WhatsApp. El formulario histórico de julio solo es referencia del archivo y no es el de enero.

Los datos de pago deben compartirse dentro del formulario oficial o por Luna durante el proceso. Si después se necesita una entrega realmente privada dentro de la web, requerirá backend y control de acceso. Un archivo JavaScript separado, una importación dinámica o un estado de React no son protección de datos.

El chat no solicita información médica, DNI, recibos, credenciales ni códigos de aprobación. Si la persona manifiesta que pagó, explica que Luna o el equipo deben verificar el movimiento. No existe una integración de verificación real activada.

## Validación

Ejecutar `npm run build` y después `npm test`. Revisar especialmente el cambio de campaña, el límite de fechas en Lima, la ausencia del número privado en `dist/assets`, la derivación sin formulario y la lectura de la bienvenida desde su primer párrafo en móvil.
