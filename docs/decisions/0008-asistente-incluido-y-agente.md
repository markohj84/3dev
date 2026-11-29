# ADR-0008 · El asistente va incluido en las webs y también suelto; el agente se vende aparte

Fecha: 2026-11-28 · Estado: **aceptada** por Marco (propietario). Sustituye a [ADR-0005](0005-oferta-1-quetzal-local.md) (Quetzal / Local) y reemplaza la escalera de IA de [ADR-0003](0003-estrategia-v2-escalera-pyme-y-web.md). No toca el estudio integrado ([ADR-0007](0007-estudio-integrado-activo-sin-precio.md)).

## Contexto

Una página web por sí sola perdió valor; el plus está en el asistente. La escalera de IA (Oferta 0 el primer flujo, Quetzal / Local, Local + WhatsApp, Flujos) iba aparte de las webs y con otra numeración, y mezclaba un peldaño de "landing + asistente" con los paquetes web. Además, el peldaño más alto ya no es "un asistente que actúa" sino un agente con una automatización.

Se analizó el costo de IA (ver el modelo de rentabilidad): con Claude Haiku 5.5 una conversación cuesta ~0.056 MXN, así que un pago único cubre decenas de miles de conversaciones. El costo de tokens no amenaza el pago único; los costos recurrentes reales son el soporte humano y el costo de Meta por WhatsApp (que se cobra aparte). Por eso el asistente puede venderse de pago único con un tope de uso justo.

## Decisión

**Todo es pago único; solo el Agente lleva mensualidad.**

Asistentes (sueltos por enlace o incluidos en una web):

| Oferta | Precio | Incluye | Tope |
| --- | --- | --- | --- |
| Asistente web (Chatbot Quetzal) | $3,900 pago único | Chatbot web | 1,000 conv/mes |
| Asistente WhatsApp | $5,900 pago único | Web + WhatsApp | 1,500 conv/mes |
| Agente con automatización | $19,900 + $4,990/mes | Web + WhatsApp + una automatización; se vende aparte | se fija en diagnóstico |

Paquetes web (con asistente incluido, sin mensualidad):

| Paquete | Precio | Asistente incluido | Tope |
| --- | --- | --- | --- |
| Web Esencial (Oferta 1) | $4,900 | Asistente web | 1,000 conv/mes |
| Web Completa (Oferta 2) | $8,900 | Asistente web + WhatsApp | 2,000 conv/mes |
| Tienda en línea (aparte) | $12,900 | Asistente web + WhatsApp | 3,000 conv/mes |

- Excedente: bloque de 500 conversaciones por $99. WhatsApp: costo de Meta por mensaje, aparte y a costo.
- Se retiran Oferta 0 "el primer flujo", Quetzal / Local, Local + WhatsApp, Quetzal / Flujos y la promoción de lanzamiento. Los clientes que ya contrataron algo de eso lo conservan en su carpeta de cliente en 3dev-quetzal.
- Diferencia que se comunica al cliente: el asistente **contesta**, el agente **contesta y actúa**. Por eso el agente es el único con mensualidad.
- El catálogo `oferta.json` sube a 3.0.0.

## Consecuencias

- El recurrente depende del Agente y de la renovación anual de las webs; los asistentes de pago único aportan caja, no MRR. El soporte humano es el costo recurrente a vigilar.
- Quedan abiertos: monto de la renovación anual de las webs, cobro en línea de la Tienda, y tiempos de entrega de los asistentes y del agente.
- Propagar con [propagacion.md](../strategy/propagacion.md): `oferta.json` → `offer.lock.json` de Quetzal → conocimiento, voz y evals.
