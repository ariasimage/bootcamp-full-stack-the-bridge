# Ejercicio Práctico

En el desarrollo web profesional, gran parte del trabajo diario consiste en **leer, comprender y arreglar código existente**. Este ejercicio simula una página web real con errores comunes de sintaxis, accesibilidad, rutas multimedia y estructuración semántica.

---

## 🎯 Objetivos de Aprendizaje

Al completar este ejercicio serás capaz de:

- **Depurar imágenes rotas** identificando diferencias entre URLs de páginas web y enlaces directos a activos multimedia.
- **Eliminar la "divitis"** sustituyendo contenedores genéricos (`<div>`) por elementos semánticos de HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`).
- **Respetar la jerarquía de encabezados**, aplicando la regla del único `<h1>` por documento.
- **Crear formularios accesibles** vinculando etiquetas `<label>` e `<input>` mediante los atributos `for` e `id`.
- **Usar IAs como copilotos** (ChatGPT/Gemini) para auditar y mejorar la calidad del código HTML.

---

## 📋 Instrucciones del Ejercicio

1. Abre el archivo `index.html` en tu editor y observa la vista previa en el navegador.
2. Identifica los errores visuales y estructurales del documento.
3. Completa las siguientes **5 Tareas de Corrección** en el código.

---

## 📝 Lista de Tareas (Checklist)

### 🔳 Tarea 1: Reparar la Imagen Rota

- [ ] Localiza la etiqueta `<img>` en el documento.
- [ ] Identifica por qué no se muestra la imagen en el navegador.
- [ ] Sustituye la URL de la imagen por una URL válida (puedes usar un _placeholder_ como `https://placehold.co/150` o una imagen de Cloudinary).
- [ ] Añade un atributo `alt` descriptivo que explique la imagen a personas que utilizan lectores de pantalla.

### 🔳 Tarea 2: Estructura Semántica (HTML5)

- [ ] Sustituye los contenedores genéricos `<div class="header">`, `<div class="main">` y `<div class="footer">` por sus etiquetas semánticas equivalentes: `<header>`, `<main>` y `<footer>`.
- [ ] Envuelve el contenido principal de la página dentro de un bloque `<section>`.

### 🔳 Tarea 3: Jerarquía de Encabezados

- [ ] Asegúrate de que existe **un único `<h1>`** en toda la página.
- [ ] Ajusta la jerarquía de los títulos inferiores (`<h2>`, `<h3>`, etc.) evitando saltarte niveles (ej. no pasar de `<h1>` a `<h4>`).

### 🔳 Tarea 4: Accesibilidad en Formularios

- [ ] Conecta cada etiqueta `<label>` con su `<input>` asignando un atributo `id` único al campo de texto y un atributo `for` coincidente a la etiqueta.
- [ ] Cambia el tipo del campo de correo electrónico de `type="text"` a `type="email"`.
- [ ] Añade el atributo `required` a los campos obligatorios del formulario.

### 🔳 Tarea 5: Auditoría de Código con IA

- [ ] Copia tu código corregido y pásalo por ChatGPT o Gemini usando el **Prompt de Auditoría** que encontrarás más abajo para comprobar si tu solución es correcta.

---

## 🤖 Copiloto de IA: Prompt de Auditoría Recomendado

Copia y pega este prompt en ChatGPT o Gemini para auditar tu trabajo al finalizar:

```txt
"Actúa como un profesor senior de desarrollo web Full Stack. Revisa mi código HTML solución:

[PEGA AQUÍ TU CÓDIGO FINAL]

Dime si la estructura es correcta o mejorable. Analiza si cumple con:

Uso correcto de etiquetas semánticas (header, main, section, footer).

Regla del único y jerarquía lógica de títulos.

Carga correcta de imágenes y atributo alt descriptivo.

Asociación correcta de formularios mediante atributos for e id."
```

🛠️ Plantilla 1: Para Encontrar y Corregir Errores (Debugging)

"Actúa como un profesor de programación Full Stack. Revisa este código HTML: [TU CÓDIGO]. Mi imagen no se carga en el navegador. No me des la solución directamente; explícame qué está fallando y dame una pista de cómo corregirlo."

📖 Plantilla 2: Para Entender Conceptos Difíciles

"Actúa como un mentor web. Explícame la diferencia entre <article> y <section> en HTML5 utilizando una analogía sencilla de la vida real."

♿ Plantilla 3: Para Auditar Accesibilidad y Calidad

"Revisa este formulario HTML: [TU CÓDIGO]. Dime si cumple con las reglas de accesibilidad (asociación label-input, atributos alt, tipos de input) y qué etiquetas semánticas debería añadir para mejorarlo."
