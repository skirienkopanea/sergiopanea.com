---
layout: ../../layouts/Prose.astro
title: Ejemplos
description: Proyectos reales hechos con IA, incluida esta web, construida en público.
---

## sergiopanea.com: esta web

Construida en público con IA, desde la primera pregunta hasta la primera publicación.

- **El plan:** no lo escribí yo. La IA me entrevistó (objetivo, público, límites, qué significa «terminado») y yo tomé las decisiones.
- **El dominio:** yo quería kpanea.com. La IA me llevó la contraria: la gente recuerda y busca los nombres de pila.
- **El hosting:** comparamos WordPress, un VPS y Cloudflare Pages. Ganó una web estática en Cloudflare Pages: hosting gratis y nada que mantener.
- **El diseño:** la primera versión parecía un terminal oscuro. En diciembre la cambié por esta, inspirada en Alicante: el mar, las olas de la Explanada y el castillo de Santa Bárbara.
- **El código:** una web en [Astro](https://astro.build) en un [repositorio público](https://github.com/skirienkopanea/sergiopanea.com), con la IA como coautora de los commits.

La historia completa está en LinkedIn, parte por parte y en inglés.

### Haz la tuya: el prompt de la entrevista

Con este prompt empezó todo. Pégalo en un chat nuevo de IA con los archivos de tu proyecto y deja que el asistente te entreviste antes de construir nada.

```
Quiero hacer una web personal. No construyas nada todavía. Primero, entrevístame para poder planificarla bien.

Agrupa las preguntas por tema, numéralas y sugiere una respuesta por defecto entre corchetes siempre que tengas una, para que yo pueda contestar «por defecto» y seguir. Mejor más preguntas que menos: siempre puedo saltarme alguna.

Cubre al menos:

1. El briefing: qué quiero conseguir, por qué importa, los límites que hay que respetar (presupuesto mensual y puntual, tiempo que puedo dedicar, fecha límite, herramientas que no voy a usar), cómo será el resultado el día que se publique y cómo sabremos que el primer borrador está completo («estará terminado cuando»).
2. Público: para quién es la web y qué quiero que haga quien la visite.
3. Alcance: qué páginas son de verdad en la primera versión y cuáles pueden esperar.
4. Dominio: qué nombre, y si es fácil de decir, escribir y recordar. Llévame la contraria si mi idea no es buena.
5. Hosting y tecnología: compara al menos un hosting de WordPress, un VPS y un hosting estático gratis, con precios actuales, esfuerzo de mantenimiento y lo fácil que es cambiar después. Recomienda uno.
6. Marca: colores, tipografías, la sensación que quiero, una foto y si deberías proponerme opciones de diseño.
7. Contenido: mi biografía o CV, qué ofrezco, enlaces a redes y qué clientes o proyectos puedo nombrar en público.
8. Idiomas.
9. Legal: qué exige mi país (aviso legal, política de privacidad, cookies) y si quiero analítica.
10. Correo: a qué dirección deberían escribir los visitantes.
11. Lo que solo puedo hacer yo (comprar el dominio, crear cuentas, enviar archivos), para saber qué me toca.

Cuando haya respondido, dame: un briefing de una página con las decisiones, un mapa de la web, una tabla que compare las opciones de hosting y tres direcciones de diseño distintas para elegir. Construye el primer borrador solo cuando haya elegido.
```

Lo que cambió gracias a esa entrevista: mi dominio, mi hosting (de un plan de pago a uno gratis) y mi diseño.

## Panea Scheffer: asistentes de IA para un negocio familiar

[Panea Scheffer](https://paneascheffer.com/es/) es el servicio de personal shopper inmobiliario de mi familia en la Costa Blanca: ayudamos a encontrar casa en todo el mercado, no solo en los portales.

- La web funciona con WordPress en 8 idiomas.
- Dos asistentes de IA trabajan en ella, cada uno con su cuenta y su jefe: uno trabaja para mí y el otro para la directora.
- Cada asistente anota todos los cambios que hace, y la web se guarda en Git una vez al día, así que cualquier cambio se puede rastrear y deshacer.

Lección: da a cada asistente de IA un papel claro, permisos claros y un registro, igual que harías con alguien que acaba de entrar en tu equipo.

### De un solo proyecto a un equipo de subagentes

Al principio, todo pasaba por un proyecto de IA: buscar datos del mercado, escribir artículos, retocar el CSS y pegar calculadoras en los artículos. Así que lo dividí en un equipo:

- **Proyecto principal (el asistente):** escribe el contenido, consigue la aprobación de la directora y luego delega.
- **Subagente de datos:** mantiene al día los datos de mercado y los impuestos de cada municipio, desde una única fuente.
- **Subagente de funciones:** construye herramientas reutilizables, como calculadoras de gastos de compra y de hipoteca.
- **Subagente de diseño:** se encarga del aspecto de la web: una paleta, un conjunto de estilos.

Lo que cambió:

- Antes las cifras se escribían a mano en cada artículo. Ahora ella aprueba un informe y se actualizan todas las páginas.
- El trabajo repetitivo usa un modelo más barato. Medido antes y después: cerca de un 75 % menos de tokens.
- Cada subagente se ocupa de lo suyo. Una paleta nueva se cambia una vez, y una calculadora se construye una vez y se reutiliza en todos los artículos, en los 8 idiomas.
- Los subagentes son de solo lectura por defecto. Solo cambian la web cuando el proyecto principal recibe un sí.

Lección: un proyecto es tu asistente, donde piensas y decides; un subagente es un trabajador al que le da un encargo. Más en el [consejo 3](/recursos/consejos/tu-agente-de-marketing-no-es-un-agente), y prompts de ejemplo para subagentes en la [página de prompts](/recursos/prompts#7-un-equipo-de-subagentes).
