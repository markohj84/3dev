# Estrategia de marca 3dev · v2.0

Brand · Product · AI — fecha: **2026-10-07** · sustituye a la Estrategia de marca v1.0 (mayo 2026) y a la sección de precios del *Proyecto Maestro de Arranque PyMEs* (agosto 2026).

Fuente de verdad estratégica de 3dev. Los precios y nombres de la oferta viven en [oferta.json](oferta.json); este documento explica el porqué. Cualquier cambio sigue el [protocolo de propagación](propagacion.md) para que el sitio, Quetzal y los documentos del Project no se desfasen.

---

## 0. Qué cambia respecto a v1.0

| Tema | v1.0 (mayo 2026) | v2.0 (octubre 2026) |
| --- | --- | --- |
| Cliente objetivo | Startups seed/serie A y empresas medianas; tickets desde USD 50,000 | **PyMEs locales primero** (Puebla, Cholula, México); P1/P2 se conservan como horizonte |
| Cliente pequeño | Se rechaza explícitamente | Se atiende con **ofertas productizadas de alcance cerrado** |
| Desarrollo web | "No hacemos sitios brochure ni landing pages sueltas" | **Línea activa: 3dev Web** — tres paquetes con precio público |
| IA | Integración a la medida dentro de proyectos grandes | **Línea activa: 3dev AI · Quetzal** — asistentes de IA, incluidos en los paquetes web y también sueltos (v3.0) |
| Estudio integrado | Oferta pública por defecto | **Oferta reactiva**: real, con precio, pero no se empuja |
| Frase de hero | "La mayoría de las agencias siguen construyendo sitios…" | Se retira: contradice vender sitios y es comparativa |
| Identidad visual, nombre, arquetipos, tono | — | **Se conservan** |

La razón del cambio: el arranque necesita clientes pagadores y casos reales (meta: 3 clientes en 90 días). Una escalera de ofertas pequeñas y claras genera ingreso, casos y relación; el estudio integrado se vuelve el último peldaño de esa relación en lugar de la puerta de entrada.

---

## 1. Resumen ejecutivo

3dev es un estudio mexicano de **Brand · Product · AI** con base en Puebla. En esta etapa opera como una **escalera de ofertas**: el negocio entra por donde tiene el dolor — su presencia en línea o su atención a clientes — y sube cuando ve el valor.

1. **3dev Web** — sitios productizados con alcance, precio y tiempo de entrega cerrados.
2. **3dev AI · Quetzal** — automatización y asistentes conversacionales para web y WhatsApp.
3. **Estudio integrado** — marca, producto e IA diseñados juntos, para quien necesita ese alcance.

El "3" sigue significando Brand · Product · AI. Lo que cambia es el orden en que el cliente lo vive: primero un sitio o un asistente que resuelven algo hoy; después, el sistema completo.

### Decisiones cerradas v2.0

- Nombre 3dev y significado Brand · Product · AI: **se conservan**.
- Arquetipos Magician + Sage: **se conservan**; en la conversación comercial con PyMEs lidera Sage (claridad, explicar sin abrumar).
- Mercado: **Puebla y Cholula primero**, México después, LATAM remoto cuando llegue.
- Oferta activa: **3dev Web + 3dev AI**. Estudio integrado: también activo desde v2.2, sin precio publicado ([ADR-0007](../decisions/0007-estudio-integrado-activo-sin-precio.md)).
- Precios: los de [oferta.json](oferta.json), revisión obligatoria tras 3 y tras 10 clientes con costos reales.

---

## 2. Posicionamiento

> **3dev es el estudio mexicano que pone a los negocios en línea y los pone a atender solos: sitios que se ven y funcionan como de empresa grande, y asistentes de IA que contestan, registran y dan seguimiento — con alcance claro y precio de PyME.**

| Componente | Lectura |
| --- | --- |
| Estudio | Criterio de diseño y técnico, no fábrica de plantillas. Cada paquete pasa por el mismo sistema de marca y calidad. |
| Mexicano | Identidad asumida; cercanía con el negocio local, en español completo. |
| En línea y atendiendo solos | Mapea a las dos líneas activas (Web y AI) sin enumerar servicios. |
| Alcance claro y precio de PyME | Precio público, alcance cerrado, sin "ilimitado". Es la promesa que filtra: quien busca algo a la medida pasa a diagnóstico. |

---

## 3. Propuesta de valor

**Principal (hero y primer contacto):**

> **Tu negocio, en línea y atendiendo a tus clientes. Sitios que se ven profesionales y asistentes de IA que contestan por ti — con precio y entrega claros.**

**Variantes aprobables:**

- **Corta (WhatsApp, LinkedIn, firma):** "Sitios web y asistentes de IA para negocios. Precio claro, entrega en días."
- **Para quien pregunta por web:** "Tu sitio listo en 5 a 10 días hábiles, con hospedaje y dominio el primer año."
- **Para quien pregunta por IA:** "Un asistente con la voz de tu negocio que contesta en web y WhatsApp, registra a quien pregunta y te avisa."
- **Para proyecto grande (reactiva):** "Diseñamos marca, producto e inteligencia al mismo tiempo, como una sola pieza."

La frase de v1.0 ("La mayoría de las agencias siguen construyendo sitios. Nosotros construimos productos inteligentes.") queda retirada: hoy 3dev sí vende sitios, y la regla de voz es no compararse.

---

## 4. Arquitectura de oferta

Precios en MXN salvo indicación. Fuente: [oferta.json](oferta.json).

### Línea 1 · 3dev Web (activa)

| Paquete | Precio | Qué es | Entrega |
| --- | --- | --- | --- |
| **Web Esencial** (Oferta 1) | $4,900 | Sitio de una sola sección; galería de hasta 5 fotos; 5 cuentas de correo. **Incluye el Asistente web** (hasta 1,000 conversaciones/mes) | 5 días hábiles |
| **Web Completa** (Oferta 2) | $8,900 | Hasta 10 secciones o páginas; galería de hasta 10 fotos; 10 cuentas de correo. **Incluye Asistente web + WhatsApp** (hasta 2,000 conversaciones/mes) | 10 días hábiles |
| **Tienda en línea** (fuera de la escalera) | $12,900 | Hasta 10 secciones con catálogo de productos; hospedaje especializado; correos ilimitados. **Incluye Asistente web + WhatsApp** (hasta 3,000 conversaciones/mes) | 10 días hábiles |

**El asistente de IA va incluido en cada paquete web, sin mensualidad.** El excedente de conversaciones se cobra en bloques de 500 por $99; el canal de WhatsApp incluido trae el costo de Meta por mensaje, aparte y a costo.

Todos incluyen: hospedaje y dominio .com / .com.mx **el primer año**, formulario de contacto, enlaces a redes, botón de WhatsApp, diseño adaptable a celular y mapa de ubicación. Desde el segundo año hay una **renovación anual** de hospedaje, dominio y mantenimiento (monto pendiente, ver §12).

Fuera de paquete (se cotiza en diagnóstico): blogs, sitios de descarga, revistas digitales, sistemas complejos tipo reservaciones de hotel o agencia de viajes, y cobro en línea dentro de la tienda (ver §12).

### Línea 2 · 3dev AI · Quetzal (activa)

El asistente también se vende suelto, por un enlace web, sin necesidad de sitio. **Todo es pago único; solo el Agente lleva mensualidad.** La diferencia que se comunica al cliente: el asistente **contesta**, el agente **contesta y actúa**.

| Oferta | Implementación | Mensualidad | Qué resuelve |
| --- | --- | --- | --- |
| **Asistente web** (Chatbot Quetzal) | $3,900 | — | Un chatbot con la voz del negocio, por enlace o sobre su sitio: responde, agenda en el chat (Cal.com), consulta un catálogo en hoja de Google, registra prospectos y avisa por correo. Un canal: web. Hasta 1,000 conversaciones/mes. |
| **Asistente WhatsApp** | $5,900 | — | Todo lo del Asistente web, también por WhatsApp: memoria de 90 días, aviso por WhatsApp, un mensaje de seguimiento y tomar la conversación desde el panel. Hasta 1,500 conversaciones/mes. Costo de Meta aparte, a costo. |
| **Agente con automatización** | $19,900 | $4,990 | Un agente que además actúa: todo lo del Asistente WhatsApp más una automatización acotada conectada al negocio (por ejemplo en n8n) y la conexión a sistemas propios (punto de venta, expedientes, seguimiento), con aprobación humana en lo sensible y soporte prioritario. Se vende aparte, sobre cualquier otra oferta. Volumen a definir en el diagnóstico. |

WhatsApp tiene costo de Meta por mensaje (desde el 1 de octubre de 2026, también cada respuesta del asistente), aparte de 3dev; se cobra a costo. Cada asistente trae un tope de conversaciones incluido y el excedente se cobra en bloques de 500 por $99. El volumen fino de cada negocio se fija en el diagnóstico. Nunca "IA ilimitada".

**Sin promoción de lanzamiento (v3.0, 2026-11-28):** la promoción de los primeros 5 negocios queda retirada junto con las ofertas Quetzal / Local. Cualquier descuento futuro lo decide y comunica una persona, nunca Quetzal. Ver [ADR-0008](../decisions/0008-asistente-incluido-y-agente.md).

### Línea 3 · Estudio integrado (activa, sin precio publicado)

Proyecto integrado Brand · Product · AI, 8 a 16 semanas, **sin precio publicado**: el alcance y el precio se definen en la primera conversación con el equipo. Proyectos de una sola capa (sólo marca, sólo producto, sólo IA): caso por caso. Es uno de los botones de apertura de Quetzal; nadie lo mete por iniciativa propia en una respuesta sobre sitios o IA. Ver [ADR-0007](../decisions/0007-estudio-integrado-activo-sin-precio.md).

### Reglas de la escalera

1. **Una sola recomendación.** Se recomienda el peldaño que resuelve el dolor que el cliente nombró, no un menú.
2. **El asistente va incluido en los paquetes web.** Cada paquete web trae un asistente sin mensualidad (Esencial: web; Completa y Tienda: web + WhatsApp). El Agente, que sí lleva mensualidad, siempre se vende aparte, encima de lo que el cliente ya tenga. El asistente suelto (por enlace) es para quien ya tiene sitio.
3. **Si hay que ceder, se cede en implementación, no en mensualidad.** Ningún descuento lo comunica Quetzal; lo decide una persona.
4. **Nada ilimitado en IA.** Cada propuesta fija volumen, canales, integraciones y excedentes.
5. **Pago:** web 50% de anticipo y 50% al entregar contra factura; AI 50% de implementación para iniciar y mensualidad al activar producción.
6. **Revisión de precios** después del 3.º cliente y del 10.º, con costos reales.

### Recorrido esperado del cliente

```
Asistente web o WhatsApp (o incluido en una web)  ──►  Agente con automatización (que actúe)  ──►  Estudio integrado
            (atender y agendar)                                   (operar)                          (producto propio)
```

Cada sitio que entrega 3dev es una puerta natural a Quetzal: el botón de WhatsApp y el formulario ya están ahí; el asistente es el siguiente paso.

---

## 5. Audiencias

Toda comunicación debe poder mapearse a P0, P1 o P2. En esta etapa, **P0 es la prioridad comercial**; P1 y P2 se atienden cuando llegan.

### P0 — PyME local con dolor visible (prioritaria)

- **Decisor:** dueño o dueña del negocio, gerente.
- **Dónde:** Puebla y Cholula primero; después el resto de México.
- **Segmentos:** clínicas dentales y de estética, inmobiliarias, salones y jardines de eventos, escuelas y academias, hoteles y hospedaje local, servicios profesionales; y cualquier negocio que hoy no tiene sitio o tiene uno viejo.
- **Dolor:** no aparece en línea, o aparece mal; contesta las mismas preguntas todo el día; pierde prospectos por responder tarde.
- **Presupuesto típico:** de $4,900 a $25,000 MXN de entrada, más mensualidad si toma IA.
- **Decide:** rápido si ve un ejemplo funcionando (demo de Quetzal, sitio publicado) y un precio claro.
- **Valora:** precio cerrado, entrega en días, trato en español, alguien que le conteste.
- **Descarta:** cotizaciones vagas, proveedores que desaparecen, "bots baratos" que inventan.
- **Filtro:** evitar por ahora negocios con volumen de atención mínimo o que sólo buscan "lo más barato"; para web, quien necesita un sistema complejo pasa a cotización.

### P1 — Startup con capital (horizonte, reactiva)

Fundador/CEO/CTO, 28–40 años, levantó seed o serie A; necesita producto con IA. Presupuesto USD 30k–150k. Se atiende con el estudio integrado cuando llega por referencia o contenido.

### P2 — Empresa mediana en transformación (horizonte, reactiva)

Director de TI/innovación, empresa de USD 10M–100M. Necesita casos, proceso y gobernanza. Se atiende con el estudio integrado; las ofertas productizadas pueden ser su primer contacto (un piloto de Quetzal).

---

## 6. Arquetipos

Se conservan **Magician (primario) + Sage (secundario)**.

- **Magician** vive en la marca: identidad visual, el sitio de 3dev, el demo de Quetzal — "esto que parecía de empresa grande, ya lo tienes".
- **Sage** lidera la conversación comercial con PyMEs: explicar con claridad qué incluye cada paquete, qué no, cuánto cuesta y cuándo está listo. La confianza de una PyME se gana con claridad, no con visión.

---

## 7. Tono de voz

Los cuatro principios no cambian:

| Somos | No somos |
| --- | --- |
| Directos | Cortantes |
| Técnicos cuando importa | Crípticos siempre |
| Confiados | Arrogantes |
| Cálidos en español | Acartonados en spanglish |

Reglas añadidas en v2.0 (ya probadas en Quetzal):

1. **No nos comparamos** con agencias ni competidores, ni en el sitio ni en conversación. Lo que nos distingue se muestra (precio claro, entrega, demo), no se pelea.
2. **No clasificamos en voz alta.** Nunca "eso es la oferta chica"; se recomienda el peldaño sin etiquetar a la persona.
3. **No nos adelantamos.** Precio, tiempos y proceso cuando el cliente pregunta o el contexto lo pide.
4. **Español completo.** Nada de "one page", "pitch", "scope", "leverage". Los paquetes se llaman Web Esencial, Web Completa y Tienda en línea.
5. **Nunca inventamos datos.** Ni cifras, ni tiempos, ni casos que no estén documentados.

**Lo que evitamos:** "Somos líderes en soluciones digitales innovadoras." · "One Page con hosting free."
**Lo que escribimos:** "Tu sitio listo en 5 días hábiles, con dominio y hospedaje el primer año. Si además quieres que alguien conteste por ti en WhatsApp, eso es Quetzal."

---

## 8. Qué somos / qué no somos

| Somos | No somos |
| --- | --- |
| Estudio con ofertas productizadas: alcance, precio y entrega claros | Agencia que cotiza "depende" sin decir de qué |
| Sitios hechos con el mismo criterio de diseño y calidad que un producto | Plantilla genérica sin revisión ni acompañamiento |
| IA que sólo afirma lo que el negocio le dio, y escala a una persona cuando no sabe | "Bot barato" o "IA ilimitada" |
| Mexicanos, en español, cerca del negocio local | Imitadores de estudios extranjeros |
| Estudio integrado cuando el proyecto lo pide | Agencia de marketing digital ni de manejo de redes sociales |

Se mantiene fuera: marketing digital, community management, soporte de productos que 3dev no construyó.

---

## 9. Modelo de negocio

**Ingresos:** implementación (web y AI) + recurrente (mensualidad AI + renovación anual web). El recurrente es la base; la implementación paga la adquisición.

**Metas de arranque (90 días, del Proyecto Maestro):** 3 clientes pagadores; costo de IA por cliente medido desde el día uno; setup del Asistente web ≤ 5 horas una vez estabilizado el onboarding; handoff correcto 100% cuando falta información.

**Criterios para tomar un proyecto fuera de paquete:** que el alcance pueda cerrarse por escrito, que el margen sea sostenible, que no exija soporte de algo que 3dev no construyó, y que pueda convertirse en caso publicado (con autorización).

**Proceso comercial:** diagnóstico de 15–30 min → demo (Quetzal funcionando o sitio publicado) → una sola recomendación → alcance por escrito → anticipo → onboarding (logotipo, textos, imágenes de al menos 1500 px; para IA: conocimiento curado) → piloto o revisión → publicación → revisión mensual corta.

---

## 10. Identidad visual

Sin cambios de nombre, logo, paleta ni tipografía (Space Grotesk + JetBrains Mono, verde profundo + jade). El sitio 3dev.mx es la autoridad de la implementación vigente ([tokens](../../src/styles/tokens.css), [contexto](../architecture/project-context.md)). Los paquetes web para clientes usan la identidad **del cliente**, no la de 3dev; lo que comparten es el estándar de calidad del [Harness](../../.3dev/QUALITY.md).

---

## 11. Sistema conectado

| Qué | Fuente de verdad | Consumidores |
| --- | --- | --- |
| Estrategia (el porqué) | este documento | Project "3dev" en claude.ai, propuestas, decks |
| Oferta, nombres y precios | [oferta.json](oferta.json) | Quetzal (`clients/3dev/offer.lock.json` + `knowledge/`), sitio, propuestas |
| Voz de Quetzal | `3dev-quetzal/clients/3dev/voice.md` | Prompt del asistente |
| Lo que Quetzal puede afirmar | `3dev-quetzal/clients/3dev/knowledge/` (curado a mano) | Prompt del asistente |
| Metodología de ingeniería | [.3dev/HARNESS.md](../../.3dev/HARNESS.md) | Claude Code y Codex en ambos repos |
| Contexto del sitio | [project-context.md](../architecture/project-context.md) | Agentes que trabajan en 3dev.mx |

El conocimiento de Quetzal **no se genera** desde este documento (regla de Quetzal: el conocimiento se cura a mano). La conexión es por **verificación**: los checks fallan si un precio del catálogo no aparece donde debe. El protocolo está en [propagacion.md](propagacion.md).

---

## 12. Decisiones abiertas

| # | Pendiente | Mientras tanto |
| --- | --- | --- |
| 1 | Monto de la renovación anual (hospedaje, dominio, mantenimiento) | Quetzal dice que se define en la cotización; no da cifra |
| 2 | ¿La Tienda en línea cobra en línea (pasarela) o sólo muestra catálogo? | Se comunica como catálogo; cobro en línea se cotiza aparte |
| 3 | Tiempos de entrega web (5 / 10 días hábiles) heredados de los paquetes anteriores | Se publican; confirmar con el primer proyecto real |
| 4 | Tecnología de los paquetes web (WordPress, Astro u otra) | Se decide con [Technology Fit](../../.3dev/TECHNOLOGY-FIT.md) en el primer proyecto; no se promete al cliente |
| 5 | Página pública de planes/precios en 3dev.mx y ajuste del hero y del formulario de contacto | No implementado; requiere autorización y su propio Discovery |
| 6 | Caso Las Cholulas con cifras verificadas | Sin cifras en Quetzal ni en el sitio hasta tenerlas |

---

## 13. Próximos pasos

1. Aplicar los cambios de Quetzal (v3.0: asistente incluido en las webs y suelto, agente aparte; conocimiento, voz 2.0, lock v3.0.0, evals) y correr `npm run check:offer` y `npm run eval:3dev`.
2. Definir el monto de renovación anual y la respuesta sobre cobro en línea (§12, 1 y 2).
3. Discovery de la página de planes en 3dev.mx: hero con la nueva propuesta de valor, opción "Sitio web" en contacto, precios desde `oferta.json`.
4. Lista de 10 prospectos P0 del nicho elegido y demo grabable (sitio + Quetzal).
5. Revisión de precios tras el 3.er cliente.
