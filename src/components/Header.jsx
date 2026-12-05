const Header = ({ answered, total }) => (
  <header className="app-header">
    <h1>La Encuesta</h1>
    <p className="app-progress" aria-live="polite">
      Respondiste {answered} de {total} preguntas
    </p>
  </header>
);

export default Header;
