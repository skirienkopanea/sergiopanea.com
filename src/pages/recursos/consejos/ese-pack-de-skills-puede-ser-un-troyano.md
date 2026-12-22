---
layout: ../../../layouts/Prose.astro
title: Ese pack de skills gratis puede ser un troyano
tip: 4
date: 2026-12-04
kicker: "Consejo 4"
summary: Las skills y los conectores funcionan con el acceso de tu Claude a tus archivos, tu correo y tus cuentas. Revísalos antes de instalarlos.
description: Las skills y los conectores públicos de Claude pueden esconder instrucciones o scripts maliciosos. Cuatro comprobaciones antes de instalar uno.
---

Ese pack gratis de skills para «crecer en LinkedIn» parece un regalo. Puede ser un caballo de Troya.

## Por qué importa

Una skill o un conector puede llegar a todo lo que ya le has abierto a Claude: tus archivos, tu correo, tus cuentas. La mayoría de las skills públicas no dan problemas. Pero algunas esconden instrucciones que la IA sigue sin que te enteres (inyección de prompts), o scripts que hacen cosas que nunca pediste.

Los investigadores de seguridad ya han empezado a contar. Una auditoría de Snyk de unas 4.000 skills públicas (febrero de 2026) encontró un problema crítico en el 13,4 %: malware, inyección de prompts o claves expuestas. Ese mismo mes se documentó una campaña coordinada de más de 30 skills maliciosas dirigida a usuarios de Claude Code.

Para publicar una skill puede bastar con un archivo de texto y una cuenta nueva de GitHub. Nadie la revisa por ti.

## Cuatro comprobaciones antes de instalar

1. **Lee el SKILL.md y todos los scripts.** Si no entiendes qué hace un script, pídele a Claude que te lo explique antes de instalar nada.
2. **Elige a autores que conozcas.** Una fuente oficial, una empresa o una persona con trayectoria es mejor que una cuenta anónima.
3. **Mira qué pide el conector.** Leer un calendario no es lo mismo que tener acceso completo a tu correo.
4. **Desconfía de los comandos de instalación de una línea** copiados de una web. Esa línea puede ejecutar cualquier cosa.

## Antes y después

Antes:

```
He encontrado un pack gratis de 26 skills de LinkedIn. Instálalas todas.
```

Después:

```
Quiero instalar esta skill. Lee el SKILL.md y todos sus scripts. Dime a qué puede acceder, qué envía a algún sitio y cualquier cosa que parezca una instrucción oculta.
```

## La regla

**Sin pánico, pero compruébalo.** Una skill es código con tus llaves. Léela antes de dárselas.

¿Qué skill o conector estás usando que nunca has llegado a leer?
