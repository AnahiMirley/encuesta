# La Encuesta · Laboratorio 1

Interfaz de la Encuesta con componentes, props y children.
Programación Integrativa de Componentes Web · Unidad 2: React · ESPE.

**Autor:** Anahí Mirley Ñacato Oña

Tiene tres pantallas apiladas: **Registro**, **Preguntas** y **Administración**.
Todavía no tiene estado: los formularios se ven pero no guardan nada.

## Cómo ejecutarlo

Requisitos: Node 22 LTS.

    git clone https://github.com/AnahiMirley/encuesta.git
    cd encuesta
    npm install
    npm run dev

Abre la dirección que muestra la terminal (por defecto http://localhost:5173).

## Estructura

    src/
    ├── App.jsx                  Compone las tres pantallas, cada una dentro de un Panel
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   ├── Panel.jsx            <section> con su <h2>; recibe id, title y children
    │   ├── RegisterForm.jsx     Nombre, correo y carrera (label + htmlFor)
    │   ├── QuestionCard.jsx     <fieldset> con <legend> y «Pregunta n de total»
    │   ├── ChoiceOption.jsx     Un radio con su texto
    │   ├── TextAnswer.jsx       Un <textarea> con nombre accesible
    │   └── AdminQuestionForm.jsx
    ├── data/
    │   └── questions.js         Las 3 preguntas del kit
    └── utils/
        └── formatProgress.js    Función pura: (number, total) → «Pregunta 1 de 3»

Ningún componente importa `questions`: los datos llegan por props desde `App.jsx`.

## Declaración de uso de IA

- **Qué pedí:** Le pasé el enunciado por partes le pedí que me indique que hacer en cad paso , los estilos. Escribió la primera versión de los componentes, App.jsx
  index.css , Panel jsx y estructura del readme 
- **Qué hice yo:**
  - Creé el proyecto con Vite y el repositorio.
  -  Reescribí Panel.jsx y ChoiceOption.jsx siguiendo el libro
  - Cambié los colores y la fuente en index.css y los textos del encabezado y del pie.
  - Cambié las carreras del formulario de registro.
  - Comprobé en DevTools → Accessibility que cada campo y cada pregunta tiene su Name,
    y que la consola no muestra errores ni avisos.