# Piloto de campañas de 3DEV

## Campaña para revisar

La oferta piloto es una página móvil de cotización por WhatsApp por $5,900 MXN, con 50% de anticipo. El primer público propuesto son negocios de distintos giros que ya cotizan en Puebla y Cholula. El tope sugerido es $1,000 MXN para siete días. La oferta de esta campaña está pendiente de aprobación comercial. El catálogo vigente distingue Web Esencial y Quetzal Local; confirma el alcance del piloto, el WhatsApp y la pauta antes de publicar.

| Variante | Texto principal | Dirección visual |
|---|---|---|
| Página web para recibir cotizaciones por WhatsApp | Creamos una página para mostrar tus servicios y facilitar que tus clientes te escriban con los datos de su solicitud. Piloto de 3DEV por $5,900 MXN. Escríbenos para revisar el alcance. | Arte editorial sobre fondo papel con oferta, explicación, precio y llamada a escribir. |
| ¿Tus clientes te piden cotización por WhatsApp? | En 3DEV creamos una página web para mostrar tus servicios y recibir solicitudes de cotización por WhatsApp. Piloto de $5,900 MXN. Cuéntanos qué ofrece tu negocio. | Arte editorial oscuro con pregunta, solución, precio y llamada a conversar. |

Primera respuesta sugerida: “Hola, soy Marco de 3DEV. La página piloto muestra tus servicios y ayuda a recibir solicitudes por WhatsApp. ¿Qué tipo de negocio tienes y qué datos necesitas para dar una cotización?”

El anticipo propuesto es de $2,950 MXN. El alcance final del piloto se confirma con cada cliente antes de enviar la propuesta. Los artes visuales quedan para revisión antes de publicar.

## Operar el piloto

Desde la raíz del repositorio, usa un archivo privado por cliente y campaña. El historial contiene los textos completos. Guarda la clave del proveedor en el gestor de secretos de tu entorno.

```sh
export THREEDEV_CAMPAIGN_STATE="$HOME/3dev-campanas/primera-campana.json"
node scripts/campaign-pilot.mjs draft
node scripts/campaign-pilot.mjs show
node scripts/campaign-pilot.mjs approve 1 "Nombre del revisor"
node --test tests/campaign*.test.ts
```

El comando draft usa ejemplos del piloto. Para generar con Gemini, configura GEMINI_API_KEY y THREEDEV_GEMINI_MODEL con un modelo habilitado en tu cuenta y ejecuta `node scripts/campaign-pilot.mjs draft-ai`. La orden envía el brief al proveedor y puede consumir cuota. Si el proveedor falla, el historial conserva su última versión. El revisor aprueba la versión completa que contiene ambos anuncios. Esta revisión no autoriza publicar ni gastar.

Para registrar una autorización humana distinta, prepara un JSON privado con `clientId`, `campaignId`, `version`, `destination` (destino comercial confirmado) y `spendCapCents` (tope aprobado en centavos). Ejecuta `node scripts/campaign-pilot.mjs authorize-launch autorizacion.json "Nombre del revisor"` solo después de obtener esa decisión. El tope no puede superar el presupuesto del brief. El historial guarda revisor, fecha, versión, destino y tope. Una versión nueva de anuncios requiere nueva revisión y autorización. Registrar la decisión no publica anuncios, no concede acceso a Meta y no verifica por sí mismo la identidad del aprobador. La publicación sigue siendo manual y debe respetar la autorización exacta.

Cuando el responsable publique manualmente una variante, registra ese hecho con un JSON privado que contenga `clientId`, `campaignId`, `version`, `variant` (A o B), `date` (AAAA-MM-DD) y `source` (referencia a una evidencia consultable de la publicación). Ejecuta `node scripts/campaign-pilot.mjs record-publication publicacion.json "Nombre del responsable"`. El registro es una declaración manual con referencia, no una comprobación automática en Meta ni una acción de publicación. Guarda la evidencia fuera del repositorio y evita datos personales en el JSON.

Para un cliente nuevo, define otra ruta en THREEDEV_CAMPAIGN_STATE, crea un brief JSON y ejecuta `node scripts/campaign-pilot.mjs init brief.json`. El comando requiere una ruta de estado nueva. El brief contiene id, clientId, offer, audience, zone, destination y budgetCents. Los primeros seis campos son textos y budgetCents es un entero positivo en centavos de MXN. Usa draft-ai para generar para ese cliente. Si el proceso termina abruptamente durante una escritura, verifica que el proceso indicado en el archivo .lock haya terminado antes de retirar ese archivo y reintentar.

## Medir las primeras conversaciones

Registra cada contacto real en el tablero comercial. Cuenta una conversación como calificada cuando identificas el negocio y su necesidad, y acepta revisar una solución. Registra el anticipo únicamente al confirmar el pago.

Para revisar un periodo o una variante, prepara un JSON con los totales de ese mismo grupo. Los campos son spendCents (pauta en centavos), conversations (conversaciones únicas), qualified (conversaciones calificadas), proposals (prospectos calificados que recibieron propuesta) y receivedCents (cobros confirmados en centavos). Ejecuta `node scripts/campaign-pilot.mjs report resultados.json`. Un cero indica que verificaste el dato. Si falta un dato, obténlo antes de calcular el resumen.

El reporte devuelve costo por prospecto calificado y cobros menos pauta, antes de costos de entrega. Con cero prospectos calificados, el costo unitario queda sin calcular. Registra la procedencia del prospecto solo cuando puedas atribuirla.

Ejecuta `node scripts/campaign-pilot.mjs review` para ver la última corrección de cada corte por anuncio y una sugerencia de revisión. El comando solicita más evidencia cuando hay pocas conversaciones. La sugerencia se revisa antes de cambiar cualquier anuncio o presupuesto.

## Seguir prospectos hasta el cobro

Registra cada avance con `node scripts/campaign-pilot.mjs lead prospecto.json "Marco"`. Usa un identificador interno en `leadId` y conserva la ruta del historial en `THREEDEV_CAMPAIGN_STATE`. Ejemplo de primer evento:

```json
{"clientId":"3dev","campaignId":"cotizaciones-whatsapp","leadId":"prospecto-1","stage":"consulta","source":"WhatsApp, anuncio A","version":1,"variant":"A","nextAction":"Responder la consulta","followUpDate":"2026-12-02"}
```

Las etapas son `consulta`, `calificado`, `propuesta`, `anticipo_confirmado` y `cerrado`. Para un referido sin anuncio, omite `version` y `variant`. En las etapas activas indica siempre `nextAction` y `followUpDate` (AAAA-MM-DD). Puedes cambiar ambos sin cambiar de etapa; el historial conserva las revisiones y `review` muestra la última acción de cada prospecto ordenada por fecha. Al pasar a `anticipo_confirmado`, añade `amountCents` y una `paymentReference` de una operación ya comprobada. El comando `review` muestra cantidades por etapa y anticipos confirmados. El historial guarda responsable, origen y fecha de cada cambio. Evita incluir números telefónicos y datos personales en los archivos de prospectos.
## Guardar resultados diarios por anuncio

Después de una publicación manual autorizada y registrada, usa `node scripts/campaign-pilot.mjs import-results resultados.json "Nombre del responsable"`. El archivo debe contener los cinco totales del apartado anterior y los campos clientId, campaignId, version (número aprobado y con autorización de campaña y gasto registrada), variant (A o B, según el orden de los anuncios), date (AAAA-MM-DD, día local) y source (referencia al corte utilizado). Incluye solo datos atribuibles a esa variante en ese día. La importación exige una publicación registrada de la misma versión y variante en esa fecha o antes. El comando guarda el corte en el historial privado de la campaña; puedes consultarlo con show.

Reimportar el mismo corte es idempotente. Si corriges un dato, el historial conserva ambas revisiones. Para comparar anuncios usa la última revisión de cada día y variante. El dato receivedCents requiere confirmación de pago independiente del anuncio.
