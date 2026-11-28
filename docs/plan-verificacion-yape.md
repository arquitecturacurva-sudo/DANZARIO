# Plan de integración: verificación de pagos con Yape

Fecha de revisión: 8 de noviembre de 2026. Estado: propuesta; no se han activado cobros, servicios ni cuentas.

> Actualización del 28 de noviembre de 2026: el contenido público ya utiliza la campaña de enero de 2027 definida en `src/data/campaign.ts`. La inscripción abre el formulario oficial de 2027 compartido por el usuario; el chatbot no recibe comprobantes ni confirma pagos. Luna atiende las consultas particulares. Las referencias de este plan al taller oct–dic son antecedentes, no el estado de la convocatoria actual. Los datos de pago no se incluyen en la aplicación pública.

## Decisión propuesta

Empezar con **verificación asistida de los yapeos al número actual** y preparar una segunda etapa de **pagos automáticos mediante una pasarela compatible con Yape**. Son dos canales distintos: una pasarela no verifica automáticamente los yapeos personales que lleguen al teléfono de Luna.

Para el prototipo actual, primero se puede diseñar y simular el recorrido completo. La operación con dinero real requerirá backend, base de datos y acceso privado para Luna. Este plan no cambia todavía la condición original de prototipo sin backend.

La fuente de confirmación será el movimiento recibido en la cuenta de Luna o el estado consultado por el servidor a la pasarela. Una captura, su lectura con OCR/IA, el botón «Ya pagué» o la pantalla de éxito del navegador no bastan para confirmar un pago. Yape advierte sobre pantallas falsas y recomienda comprobar los movimientos recibidos. [Fuente oficial: identificación de yapeos falsos](https://www.yape.com.pe/preguntas-frecuentes/enviar-y-recibir-yapeos/como-identifico-un-yapeo-falso).

## Dos modalidades

| Modalidad | Cómo se confirma | Alcance |
| --- | --- | --- |
| Yape directo a Luna | Luna contrasta la solicitud con sus movimientos y registra su decisión | Primera versión real, compatible con el número actual |
| Yape dentro de una pasarela | El backend consulta el pago y procesa sus notificaciones verificadas | Automatización de los pagos iniciados por esa integración |

Yape indica que, para incorporar pagos por internet en una web, se debe contactar con Culqi, Niubiz o Izipay. No se asume una API directa disponible para consultar los yapeos del número personal. [Fuente oficial: Yape en la web del comercio](https://www.yape.com.pe/preguntas-frecuentes/compras-por-internet/como-puedo-tener-la-opcion-de-compras-por-internet-codigo-de-aprobacion-yape-en-l).

Culqi es un candidato a evaluar para la segunda etapa porque documenta pagos Yape y eventos webhooks; la elección queda sujeta a afiliación, habilitación del medio, costos y condiciones del comercio. No hay proveedor contratado ni comisiones asumidas en esta propuesta. [Pagos Yape](https://docs.culqi.com/es/documentacion/pagos-online/cargo-unico/tokens-yape/), [webhooks](https://docs.culqi.com/es/documentacion/pagos-online/webhooks/).

## Reglas de Luna que la integración debe respetar

- El taller oct–dic permanece SOLD OUT hasta enero de 2027: solo lista de espera, sin botón de pago ni sesión de cobro.
- Julio se conserva como edición anterior: su inversión S/170 y su formulario no se utilizan para cobrar una edición nueva.
- Antes de habilitar una edición, Luna define precio, fecha, aforo, disponibilidad y versión de condiciones. Un precio no configurado bloquea el cobro.
- El plazo de pago es, como máximo, una semana antes del inicio. El backend calculará `payment_deadline_at` en `America/Lima`. Una solicitud fuera de plazo requiere decisión explícita de Luna.
- Completar el formulario solicita un cupo; para confirmarlo también debe existir pago verificado y disponibilidad asignada.
- El destino de Yape directo se entrega por el canal privado de inscripción. El WhatsApp público de Luna sigue siendo un canal de consulta distinto del número de pago.
- Cancelaciones, penalidad del 50% y solicitudes excepcionales se revisan con Luna. La primera integración no ejecuta penalidades ni devoluciones automáticas.
- Plin queda fuera de la automatización Yape; no se marcará como verificado por usar el mismo número receptor.

## Flujo para la alumna

1. Elegir una edición activa con precio confirmado y cupos disponibles.
2. Completar nombre y un canal de contacto; registrar la versión de condiciones aceptadas. Crear una solicitud con referencia única. No solicitar DNI para verificar un pago salvo que exista una necesidad definida por separado.
3. Ver el importe exacto de esa solicitud y las instrucciones del canal elegido. El importe se fija en el servidor, en céntimos de PEN; no se acepta el monto enviado por el navegador como autoridad.
4. En Yape directo: pagar al destino de Luna y pulsar «Ya pagué». Informar nombre del pagador y fecha/hora aproximada; permitir constancia opcional como apoyo. Si pagó un tercero, asociarlo a la misma solicitud.
5. Mostrar **«Pago informado · pendiente de verificación»**, nunca «Pago confirmado» por el simple envío de la constancia.
6. Consultar el estado mediante un enlace privado difícil de adivinar, sin crear una cuenta de alumna. El enlace no expondrá la información de otras personas.
7. Mostrar «Inscripción confirmada» únicamente cuando el pago y la asignación de cupo hayan concluido. Si falta resolver una diferencia, explicar el motivo y facilitar contacto con Luna.

La referencia de inscripción ayuda a identificar a la alumna, pero no se presupone que Yape la incorpore al movimiento bancario.

## Verificación asistida: panel privado de Luna

Lista con filtros: edición, pendiente, con diferencia, verificado y atendido. Cada solicitud muestra importe esperado, pagador declarado, fecha aproximada y evidencia, si existe.

Luna revisa en Yape el movimiento recibido y contrasta destino, importe, fecha y pagador. La documentación oficial indica que los movimientos permiten consultar nombre, fecha y monto. [Historial de movimientos](https://www.yape.com.pe/preguntas-frecuentes/in-app/como-veo-mi-historial-de-movimientos-o-yapeos).

Acciones propuestas:

- **Verificar pago:** registrar el movimiento contrastado, quién revisó y cuándo. Comprobar que no esté ya asignado a otra inscripción.
- **Solicitar aclaración:** registrar el motivo, por ejemplo importe diferente, pago de tercero sin identificar o movimiento aún no localizado.
- **Rechazar la solicitud de verificación:** registrar el motivo sin borrar la evidencia ni el historial. No equivale a afirmar automáticamente que hubo fraude.

Si la cuenta no proporciona un identificador estable del movimiento, no se inventará uno a partir de la captura ni del código de seguridad. La conciliación será manual y auditada; nombres e importes iguales no permiten deduplicar por sí solos.

Yape Empresa ofrece ayudantes para verificar ventas y reportes de movimientos. Es una opción operativa si Luna decide afiliarse; esas funciones no se toman como evidencia de una API conectable a la web. [Yape Empresa](https://www.yape.com.pe/productos/yape-empresa).

## Estados y asignación de cupos

Mantener pago e inscripción separados para registrar correctamente un dinero recibido aunque el cupo ya no esté disponible.

| Objeto | Estados propuestos |
| --- | --- |
| Pago | `pending`, `reported`, `under_review`, `verified`, `rejected`, `failed` |
| Solicitud de inscripción | `requested`, `confirmed`, `expired`, `cancelled`, `needs_resolution` |

- Solo un pago verificado permite intentar confirmar la inscripción.
- La verificación del pago y la asignación del cupo se resuelven de forma atómica en base de datos para evitar dos confirmaciones sobre el último cupo.
- Si llega dinero después del vencimiento o sin cupos, se conserva el pago verificado y la inscripción pasa a `needs_resolution`. Se avisa a Luna; no se borra el pago ni se promete matrícula.
- Las solicitudes pendientes no deben bloquear indefinidamente el aforo. Antes de activar cobros se definirá una política de retención temporal de cupos. En la etapa asistida, Luna debe aprobar la disponibilidad antes de indicar que se puede pagar.
- Los fallos y reintentos técnicos no deben transformar un pago ya verificado en pendiente o generar un segundo cargo.

## Arquitectura de la versión real

Mantener React + TypeScript + Vite para la página. Añadir una API TypeScript, una base de datos transaccional, almacenamiento privado para constancias opcionales y autenticación exclusiva para el panel de Luna. El hosting se elegirá cuando se implemente; no requiere migrar la página a otro framework.

`src/data/luna.ts` sigue conteniendo el contenido público. Los pagos, la disponibilidad real, los documentos, los secretos y el historial de revisión vivirán en servicios privados, separados del bundle y del repositorio.

Datos mínimos propuestos:

| Entidad | Datos principales |
| --- | --- |
| `class_editions` | Edición, estado, aforo, precio en céntimos, moneda, inicio, límite de pago, versión de condiciones |
| `registrations` | Referencia, edición, alumna, contacto, aceptación, estado, hash del token privado de consulta |
| `payment_attempts` | Inscripción, canal, importe esperado, pagador declarado, estado, identificador externo cuando exista |
| `payment_evidence` | Archivo privado opcional, tipo, tamaño, fecha y vínculo con la solicitud |
| `payment_reviews` | Pago, decisión, movimiento contrastado, revisora, fecha y motivo |
| `provider_events` | Proveedor, identificador único del evento, resultado y estado de procesamiento |

Endpoints orientativos, sin asumir todavía el esquema del proveedor:

- `POST /api/registrations`: validar edición y crear solicitud. Aplicar idempotencia y límites de frecuencia.
- `POST /api/registrations/:id/payment-reports`: informar Yape directo con autorización sobre esa solicitud; no verificarlo.
- `GET /api/registrations/:id/status`: devolver un resumen mínimo al titular del enlace privado.
- `POST /api/admin/payments/:id/review`: aprobar o pedir aclaración con sesión autorizada y control de concurrencia.
- Segunda etapa: `POST /api/registrations/:id/checkout` y `POST /api/webhooks/payments/:provider`.

El formulario de Google de julio continúa como archivo. Para cobros nuevos, la aplicación debe crear la referencia de inscripción; un formulario externo, si se conserva, necesitará una vinculación fiable con esa referencia. No se conciliará por nombre solamente.

## Segunda etapa: confirmación automática

1. Confirmar afiliación y condiciones del comercio; habilitar Yape en el producto de la pasarela elegido y obtener credenciales de pruebas.
2. Crear la solicitud en el backend y registrar un intento de pago ligado a esa solicitud. Preferir checkout alojado o componentes oficiales para gestionar la autorización del pago.
3. Guardar el identificador que devuelve la pasarela. Una tokenización exitosa no equivale a un cargo exitoso.
4. Recibir eventos en HTTPS y aplicar el mecanismo de autenticación documentado por el proveedor. No asumir una firma HMAC ni un nombre de evento sin verificar el contrato concreto.
5. Consultar desde el servidor el recurso correspondiente usando credenciales privadas. Validar estado final de pago, importe, moneda, cuenta de comercio, entorno y asociación a la inscripción. El cuerpo del webhook y el retorno del navegador no son autoridad suficiente.
6. Procesar cada evento una sola vez mediante restricciones únicas y transacciones. Guardar el evento antes de acusar recibo; si se delega procesamiento, utilizar una cola persistente con reintentos.
7. Confirmar el cupo o abrir una incidencia según disponibilidad y plazo. Separar el importe bruto pagado de las comisiones y del posterior abono al comercio.
8. Conciliar periódicamente los intentos pendientes con la API para recuperar notificaciones perdidas. No repetir un cargo de resultado desconocido sin consultar primero el intento existente.

Culqi documenta eventos, consulta de eventos y recursos de pagos. Los nombres y estados concretos se fijarán durante la prueba de integración del producto elegido. [Referencia oficial de API](https://apidocs.culqi.com/).

Un pago realizado fuera de ese checkout, directamente al número de Luna, seguirá por el circuito asistido. No se puede inferir que una pasarela informará también los yapeos personales.

## Privacidad y acceso

- No pedir acceso a la cuenta Yape de Luna, PIN, contraseña ni códigos de inicio de sesión. Tampoco leer notificaciones del teléfono ni automatizar la app bancaria como mecanismo de verificación.
- La autorización de una compra debe ocurrir en el flujo oficial del proveedor; el chatbot no recogerá códigos de aprobación ni datos bancarios.
- Guardar las claves privadas únicamente en backend; nunca en variables `VITE_*` ni en `luna.ts`.
- Constancias opcionales en almacenamiento privado, con control de tipo y tamaño, acceso temporal y periodo de conservación definido antes de operar.
- Panel privado con permisos, protección de sesiones y registro de decisiones. El chatbot no puede aprobar pagos.
- No publicar una lista de pagadoras, comprobantes, importes individuales ni enlaces privados en logs o analítica.
- En la primera versión no habrá correos ni WhatsApps enviados automáticamente. Se mostrará el estado en la web; las notificaciones externas se añadirán como una función posterior explícita.

## Entregas y criterios de aceptación

### A. Prototipo del flujo, sin dinero real

Diseñar selección de edición, instrucciones de Yape, reporte, estado pendiente, confirmación y aclaración, con datos ficticios y etiqueta visible de simulación. El estado simulado no debe presentarse como comprobación real de un yapeo.

### B. Versión operativa asistida

Implementar API, persistencia, panel privado y conciliación humana. Validar todo con datos de prueba antes de abrir una edición pagable. Requiere definir precio de una edición nueva, aforo, límite de pago, retención de cupos y quién revisará.

### C. Prueba con pasarela y automatización

Probar integración en entorno de pruebas y conciliar resultados en el panel del proveedor. El paso a cobros reales dependerá de que Luna elija y habilite el proveedor y se hayan completado las pruebas; este plan no autoriza realizar cargos de prueba reales.

Pruebas obligatorias para B/C según corresponda:

1. «Ya pagué» y una captura no confirman el pago ni el cupo.
2. Una captura reutilizada o dos solicitudes del mismo movimiento no producen dos matrículas.
3. Precio desconocido, edición histórica y taller SOLD OUT bloquean el cobro.
4. S/170 no se asigna automáticamente a la edición actual.
5. Importe insuficiente, moneda o destino distintos y pago no localizado requieren aclaración.
6. Una tercera persona puede pagar por la alumna; se conserva el vínculo correcto.
7. Dos pagos concurrentes no sobreasignan el último cupo; el conflicto queda registrado sin perder el dinero recibido.
8. Un pago fuera de plazo no confirma silenciosamente una inscripción vencida.
9. Un webhook falsificado, repetido, fuera de orden o de pruebas no confirma un cobro real.
10. Cerrar el navegador o perder un webhook no pierde la posibilidad de conciliación.
11. Una persona no puede consultar o modificar otra inscripción; los documentos son privados.
12. El chatbot distingue «informado», «en revisión» y «confirmado» y remite la decisión a la fuente autorizada.

## Decisiones pendientes antes de implementar la versión real

- Empezar por verificación asistida o contratar directamente la pasarela.
- Tipo de cuenta Yape disponible y acceso de Luna a sus movimientos; en la ruta automática, comercio/proveedor habilitado.
- Próxima edición realmente abierta, precio, aforo y reglas de retención de cupos.
- Persona que revisa, plazo operativo de revisión y canal de aclaraciones.
- Mantener el formulario externo o usar uno propio para nuevas convocatorias.
- Hosting, persistencia, autenticación administrativa y conservación de constancias.

Recomendación para este proyecto: **A → B → C**. Primero validar la experiencia y la operación con Luna, después automatizar los pagos que nazcan en una pasarela. Si la prioridad pasa a ser confirmación inmediata sin revisión humana, priorizar A → C y dejar los yapeos directos como canal asistido separado.
