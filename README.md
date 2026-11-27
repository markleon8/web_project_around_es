# Proyecto web responsivo con JavaScript

## Nombre del proyecto

Around the U.S.

## Descripción del proyecto

Proyecto realizado durante los Sprints 7, 8 y 9 del bootcamp de desarrollo web en TripleTen.
Es una galería de destinos donde el usuario puede editar su perfil (nombre y ocupación), agregar y eliminar lugares, dar "me gusta" y ver cada imagen ampliada, todo con ventanas emergentes (popups) y JavaScript puro.

### Novedades del Sprint 9

- Validación en tiempo real de los formularios "Editar perfil" y "Nuevo lugar" con atributos HTML5 (`required`, `minlength`, `maxlength`, `type="url"`) y la API `ValidityState`.
- Mensajes de error del navegador (`validationMessage`) mostrados debajo de cada campo.
- Botón "Guardar" inactivo mientras algún campo no sea válido.
- Función universal `enableValidation(config)` que recibe un objeto con los selectores y clases.
- La validación se restablece cada vez que se abre un formulario.
- Las ventanas emergentes se cierran con la tecla Esc y al hacer clic en la superposición.
- Las tarjetas se crean a partir de un `<template>`, sin usar `innerHTML` con datos del usuario.

## Tecnologías y técnicas utilizadas

- HTML5 semántico: estructura clara y accesible.
- JavaScript Vanilla, sin frameworks.
- Validación de formularios con HTML5 y JavaScript (`ValidityState`, `validationMessage`).
- Manejo de eventos con `addEventListener` y `querySelector`.
- Diseño de componentes modales (popups).
- Metodología BEM y organización de carpetas por bloques.
- Flexbox y Grid Layout.
- Media queries y diseño responsive.
- Fuentes personalizadas con `@font-face` (Inter en formato .woff2).
- Git y GitHub con ramas (main, develop, feature/\*).

## 🌐 Enlace a GitHub Pages

https://markleon8.github.io/web_project_around_es/
