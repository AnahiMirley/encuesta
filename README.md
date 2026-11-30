# La Encuesta · Laboratorio 1

Interfaz de la Encuesta con componentes, props y children (Programación Integrativa de Componentes Web · Unidad 2: React · ESPE).

Tiene tres pantallas apiladas: **Registro**, **Preguntas** y **Administración**. Todavía no tiene estado: los formularios se ven pero no guardan nada.

## Cómo ejecutarlo

Requisitos: Node 22 LTS.

```bash
git clone <url-del-repositorio>
cd encuesta
npm install
npm run dev
```

Abre la dirección que muestra la terminal (por defecto http://localhost:5173).

## Estructura

```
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
│   └── questions.js         Las 3 preguntas de prueba
└── utils/
    └── formatProgress.js    Función pura: (number, total) → «Pregunta 1 de 3»
```

Ningún componente importa `questions`: los datos llegan por props desde `App.jsx`.

## Declaración de uso de IA

<!-- Completa esta sección con tus palabras: qué pediste y qué cambiaste. -->

- **Herramienta:** Claude (Anthropic).
- **Qué pedí:** 
- **Qué cambié o revisé yo:** 
