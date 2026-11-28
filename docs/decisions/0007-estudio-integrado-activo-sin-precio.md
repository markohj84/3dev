# ADR-0007 · El estudio integrado pasa a oferta activa, sin precio publicado

Fecha: 2026-11-28 · Estado: **aceptada** por Marco (propietario). Cambia la Línea 3 de [ADR-0003](0003-estrategia-v2-escalera-pyme-y-web.md); no cambia 3dev Web ni la escalera de IA.

## Contexto

Desde v2.0 el estudio integrado era una oferta reactiva: real, con precio desde USD 50,000, pero sin empujarse. Quetzal daba esa cifra cuando alguien la preguntaba. Para un prospecto que apenas llega, un piso en dólares cierra la conversación antes de que exista. Al mismo tiempo, el saludo de Quetzal pasa a cuatro botones cortos, y uno de ellos es «Proyecto de marca».

## Decisión

- El estudio integrado es oferta activa, al mismo nivel que 3dev Web y 3dev AI en la apertura de Quetzal.
- No tiene precio publicado (`from: null` en `oferta.json`). Ni Quetzal ni el sitio dan una cifra ni confirman una que traiga el prospecto: el alcance y el precio se definen en la primera conversación con el equipo.
- Se conserva que nadie lo mete por iniciativa propia en una respuesta sobre sitios o sobre la escalera de IA.

## Consecuencias

El precio queda en manos del equipo, que lo da según el alcance. Quien pregunte por "los 50 mil dólares" ya no recibe confirmación: recibe la invitación a platicar. Revisar con los primeros prospectos que lleguen por el botón cuántos agendan y qué alcance traen.
