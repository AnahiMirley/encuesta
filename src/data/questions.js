// Reemplaza este archivo por el questions.js de Lab1_Encuesta_kit.zip.
const questions = [
  {
    id: "q1",
    text: "¿Con qué frecuencia usas el laboratorio de computación?",
    type: "choice",
    required: true,
    options: [
      { id: "q1-a", text: "Todos los días" },
      { id: "q1-b", text: "Una o dos veces por semana" },
      { id: "q1-c", text: "Casi nunca" },
    ],
  },
  {
    id: "q2",
    text: "¿Cómo calificas la conexión a internet del campus?",
    type: "choice",
    required: true,
    options: [
      { id: "q2-a", text: "Buena" },
      { id: "q2-b", text: "Regular" },
      { id: "q2-c", text: "Mala" },
    ],
  },
  {
    id: "q3",
    text: "¿Qué mejorarías del campus?",
    type: "text",
    required: false,
    options: [],
  },
];

export default questions;
