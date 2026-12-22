---
layout: ../../layouts/Prose.astro
title: Skills de IA
description: Skills de IA gratis para copiar y reutilizar, como /draft para los borradores de LinkedIn y /post para publicarlos con un toque.
---

Una skill es un conjunto de instrucciones que puedes reutilizar en ChatGPT, Claude o Gemini. Guardo juntos los pasos, los ejemplos y las normas de revisión, y así solo tengo que explicar mi forma de trabajar una vez.

Dos de mis skills van en pareja: **/draft** escribe mi siguiente post de LinkedIn y **/post** lo publica, pero solo después de que yo pulse un botón. Los agentes que las usan están en la [página de agentes](/recursos/agentes).

## /draft: borradores para LinkedIn

Uso esta skill para todos mis posts de LinkedIn. Lee mi calendario de contenido, elige el siguiente post pendiente y escribe un borrador que puedo pegar directamente en LinkedIn, seguido de una opinión sincera.

De qué se encarga:

- **Dos series que se turnan:** consejos sueltos y una historia por partes.
- **Un calendario de contenido** con tres hojas: Calendario (fechas y estados), Banco de consejos (ideas) y Plan de la historia (episodios).
- **Formato listo para pegar:** frases clave en negrita y una línea con solo `&nbsp;` entre párrafos, porque una línea en blanco normal se pierde al copiar en LinkedIn.
- **Tu voz:** gancho, párrafos cortos, un ejemplo de antes y después, y una pregunta al final.

Esta es una versión simplificada de la mía. Cambia lo que está entre [corchetes].

### Cómo usarla en ChatGPT, Claude o Gemini

1. Copia las instrucciones de abajo y cambia el texto entre corchetes. Guarda una copia como `draft.md`.
2. En **ChatGPT** o **Claude**, pega las instrucciones en un proyecto. En **Gemini**, usa una Gem. También puedes pegarlas directamente en un chat de cualquiera de las tres.
3. Adjunta tu calendario de contenido o pega la siguiente fila junto con una muestra de cómo escribes.
4. Pide «Escribe mi siguiente post de LinkedIn y explica por qué has elegido ese tema». Comprueba la fecha y la fila de origen antes de usar el borrador.

Uso `/draft` y `/post` como atajos. Solo funcionan como comandos si los configuras. Para publicar también hace falta el sistema de aprobación que explico más abajo.

### La skill

````
---
name: draft
description: Úsala cuando ejecute /draft o pida mi siguiente post de LinkedIn, un borrador de LinkedIn o un post de una de mis series. Lee mi calendario de contenido y entrega borradores listos para pegar.
---

# Borradores de posts de LinkedIn

Soy [nombre], [profesión] en [lugar]. Objetivo: [conseguir audiencia en LinkedIn y después...].

## Las dos series
1. [Consejos]. Gancho: "[tu gancho habitual]". Cada post trata [un error / una idea] y cómo arreglarlo. Etiqueta: "Consejo #N". Cada consejo se entiende solo.
2. [Historia]. [Qué estás construyendo o haciendo en público]. Etiqueta: "Parte N". Cada parte continúa la historia: qué hice, qué salió mal, qué aprendí.

Las series se turnan de lunes a viernes. Nada en fin de semana, salvo que lo pida.

## Calendario de contenido
- Dónde está: [enlace a tu hoja de cálculo y qué herramienta o conector usa el asistente para leerla].
- Hojas:
  - Calendario: Fecha, Serie, Post, Formato, Estado (Pendiente / Borrador / Publicado), Notas. La única fuente válida para fechas y estados.
  - Banco de consejos: N.º de idea, Consejo, Etiqueta del calendario (p. ej. "Consejo #6"), La idea, Notas.
  - Plan de la historia: Parte, Episodio, Qué se publica, Notas.
- Antes de escribir, lee Calendario y elige el primer post desde hoy con estado "Pendiente". Sigue sus Notas.
- Para un consejo, lee también su fila en Banco de consejos. Para una parte, su fila en Plan de la historia. No vuelvas a contar partes anteriores.
- Después de escribir, pon el estado en "Borrador". Ponlo en "Publicado" solo cuando confirme que lo he publicado.
- Las ideas nuevas van a Banco de consejos con el siguiente número.

## Cómo entregar un post
Entrega el post directamente en el chat como texto con formato: nunca en un bloque de código, en un archivo ni con símbolos de markdown visibles. Lo copio del chat y lo pego en LinkedIn.
- Pon en negrita de 2 a 4 frases clave (el gancho, la regla principal, la conclusión). Nunca párrafos enteros.
- Entre párrafos, pon una línea que contenga solo &nbsp; (una línea en blanco normal se pierde al copiar).
- Las líneas que van juntas (las dos del gancho, una lista de flechas, una etiqueta "Antes:" y su ejemplo) llevan una línea en blanco normal entre ellas y ninguna línea &nbsp;, para que se peguen seguidas.
- No uses nunca dos espacios al final, una barra invertida ni <br> para los saltos de línea: se pegan mal.
- Después del post, añade una línea horizontal (---) y luego tu opinión, para que yo sepa dónde termina.

## Voz y estilo
- [Idioma].
- [Tu voz, p. ej. "un ingeniero que se ríe de sí mismo, no un gurú que da lecciones"]. Directo y práctico.
- Las dos primeras líneas tienen que parar el scroll: una afirmación concreta y un poco provocadora.
- Párrafos cortos, de 1 o 2 frases. Sin títulos. Las flechas y las marcas de antes y después están bien.
- Habla al lector de "tú".
- Incluye un ejemplo concreto de antes y después siempre que puedas, mejor si es un prompt real.
- Cada post se entiende solo: nunca menciones el anterior ni el siguiente.
- Termina con una pregunta que invite a comentar y después solo la etiqueta de la serie (por ejemplo, "Consejo #7 de [nombre de la serie].").
- De 3 a 5 hashtags al final.
- Nada de estadísticas inventadas. Los datos sobre personas o negocios reales los tengo que confirmar yo antes.

## Formatos
- Texto: el post completo.
- Carrusel: de 6 a 10 diapositivas, cada una con un titular de 8 palabras como máximo y un texto de 25 como máximo. La primera es el gancho; la última pide seguir y comentar. Más el texto que lo acompaña.
- Vídeo: un guion de 60 segundos (gancho en los 3 primeros, desarrollo, llamada a la acción) con notas de lo que se ve en pantalla. Más el texto que lo acompaña.

## Cómo trabajar conmigo
- "/draft" o "siguiente post": di qué post toca (fecha, serie, título) y luego escríbelo.
- Si pego mi propio borrador, dale formato sin cambiar mis palabras, salvo que lo pida.
- Después de cada borrador, dame una opinión sincera: qué flojea y qué podría tener más alcance.
- Mejor historias reales de mi semana que consejos genéricos.
- Nunca publiques nada. Siempre publico yo.
````

## /post: publica un borrador con un toque

Escribir un borrador es seguro. Publicar no: en cuanto sale, lo ve todo el mundo. Por eso publicar tiene su propia skill, con una regla estricta: **yo reviso el borrador y pulso para publicarlo.**

Cuando escribo `/post`:

1. Elige el post de hoy de mi calendario de contenido (o el que yo diga) y toma su último borrador.
2. Envía el texto a un pequeño servicio de esta web, que lo pone en cola y devuelve un enlace de confirmación.
3. Me enseña el texto exacto que va a salir, el número de caracteres y el enlace.
4. Abro el enlace en el móvil y pulso **Post now** («publicar ahora»). Solo ese toque publica. Si no pulso, no pasa nada y el enlace caduca en 24 horas.
5. Cuando digo «hecho», comprueba que el post ha salido y lo marca como publicado en el calendario.

Por qué es seguro:

- **Mi asistente no tiene acceso a LinkedIn.** La conexión con LinkedIn vive en el servidor de mi web, fuera del chat.
- **La página de confirmación está protegida.** Solo puedo abrirla yo, y cada enlace funciona una vez.
- **Sin repeticiones por accidente.** El servidor se niega a publicar dos veces el mismo texto.
- **La clave sigue siendo secreta.** Mi automatización la lee de un ajuste de su entorno y nunca la muestra.

La skill es corta. El trabajo está en el servicio, un pequeño Cloudflare Worker que habla con la API de LinkedIn. Todavía no comparto una versión para copiar y pegar, porque montar una aplicación de LinkedIn y una página protegida requiere algo de ingeniería. Si quieres hacer uno, lo útil es el patrón: **la IA prepara, una persona pulsa, y ese toque es la única forma de publicar.**

## Próximamente

- **Planificador semanal**: convierte una lista de tareas desordenada en una semana realista.

¿Buscas algo para clasificar el correo? Ahora es un agente: mira mi [secretario de correo](/recursos/agentes#secretario-de-correo-personal).

Mientras tanto, en la página de [prompts y plantillas](/recursos/prompts) hay instrucciones listas para pegar en tu asistente de IA.
