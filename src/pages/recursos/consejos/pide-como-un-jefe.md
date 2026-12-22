---
layout: ../../../layouts/Prose.astro
title: Pide como un jefe, no como un ingeniero
tip: 1
date: 2026-12-01
kicker: "Consejo 1"
summary: Dile a Claude qué necesitas y cuándo está terminado, no cómo hacerlo.
description: Los ingenieros suelen decirle a Claude cómo hacer el trabajo. Los jefes le dicen cuál es el trabajo. Por qué lo segundo funciona mejor.
---

Si eres ingeniero de software, es bastante probable que tu jefe use Claude mejor que tú.

Los jefes llevan años aprendiendo a delegar. No le dicen a su equipo qué función escribir ni qué librería usar. Explican qué hay que conseguir, por qué importa, para cuándo hace falta y cómo se sabe que ha salido bien. Y luego dejan que el equipo encuentre el camino.

Así es exactamente como mejor funciona Claude.

Los ingenieros solemos hacer lo contrario. Estamos tan acostumbrados a pensar en la implementación que tratamos a Claude como a un programador júnior.

## Pide como un jefe

Dile a Claude:

- **Qué** quieres conseguir
- **Por qué** importa
- Qué **límites** tiene que respetar
- Cómo es el **resultado** que esperas
- Cómo sabrás que la tarea está **terminada**

Sé estricto con los requisitos y flexible con la implementación.

## Ejemplo

❌ El prompt del ingeniero:

```
Escribe un script de Python que lea un CSV con pandas, recorra las filas y envíe un correo con smtplib.
```

✅ El prompt del jefe:

```
Cada lunes, mis 40 clientes deberían recibir un recordatorio de sus facturas pendientes. Los datos están en este CSV. Los correos tienen que salir de mi cuenta de Outlook y sonar cercanos y personales, no robóticos. La tarea está terminada cuando pueda ejecutar un solo comando, enviar todos los recordatorios y ver un resumen de quién ha recibido qué.
```

La misma tarea, un enfoque totalmente distinto y un punto de partida mucho mejor.

## ¿Y los detalles?

Las grandes decisiones de arquitectura las sigo tomando yo. Y como me dijeron en los comentarios de LinkedIn, en un proyecto de código real lo ideal es el prompt del jefe más tus normas: librerías aprobadas, convenciones y «consúltame antes de tomar decisiones de diseño importantes». Son límites, y los límites van en el briefing.

[Lee el post original y los comentarios en LinkedIn (en inglés) →](https://www.linkedin.com/in/sergiopanea/)
