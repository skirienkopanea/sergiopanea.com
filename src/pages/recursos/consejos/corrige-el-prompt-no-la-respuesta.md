---
layout: ../../../layouts/Prose.astro
title: Corrige el prompt, no la respuesta
tip: 5
date: 2026-12-07
kicker: "Consejo 5"
summary: Cada «no, así no» se queda en el chat y empeora la siguiente respuesta. Vuelve al prompt que falló y corrígelo ahí.
description: Deja de acumular correcciones en un chat de Claude. Vuelve al prompt que falló, corrígelo y ejecútalo de nuevo.
---

Vas parcheando la respuesta en lugar de corregir el prompt. Cada «no, así no» que escribes empeora la siguiente respuesta.

## El bucle

Todos caemos en él:

- Pides algo.
- Sale mal.
- «Más corto». «No, más formal». «Deja la introducción de antes». «¿Por qué has quitado la tabla?»

Diez mensajes después, el chat está lleno de instrucciones que se contradicen, y Claude intenta seguirlas todas a la vez.

## Por qué pasa

**Cada corrección se queda en el contexto.** Claude vuelve a leer toda la conversación en cada turno, incluido el borrador fallido y todas las medias instrucciones que añadiste para arreglarlo.

## La solución: vuelve atrás, no parchees

Vuelve al mensaje en el que se torció, corrige ese prompt y ejecútalo de nuevo.

- **En la app de Claude:** edita tu mensaje anterior.
- **En Claude Code:** escribe /rewind o pulsa Esc dos veces.

## Antes y después

Antes (mensaje 7):

```
Vale, pero más corto, y no tan comercial, y deja la lista de la versión 2, y en español, no en inglés
```

Después (mensaje 1, editado):

```
Escribe una novedad de producto de 120 palabras para clientes, en español. Clara y objetiva, sin tono comercial. Tres puntos: qué cambia, por qué y qué tienen que hacer.
```

## La regla general

- **¿Un cambio pequeño?** Dilo y ya está.
- **¿Va en mala dirección?** Vuelve atrás y corrige el prompt original.
- **¿El chat es un lío?** Empieza uno nuevo.

¿Cuál es el bucle de correcciones más largo en el que te has metido?
