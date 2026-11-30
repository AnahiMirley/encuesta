const AdminQuestionForm = () => (
  <form className="form" noValidate>
    <div className="field">
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input id="admin-text" name="text" type="text" />
    </div>

    <div className="field">
      <label htmlFor="admin-type">Tipo</label>
      <select id="admin-type" name="type" defaultValue="choice">
        <option value="choice">Opción múltiple</option>
        <option value="text">Respuesta abierta</option>
      </select>
    </div>

    <div className="field">
      <label htmlFor="admin-options">Opciones</label>
      <textarea
        id="admin-options"
        name="options"
        rows="4"
        aria-describedby="admin-options-help"
      />
      <p id="admin-options-help" className="help">
        Escribe una opción por línea.
      </p>
    </div>

    <div className="field field-inline">
      <input id="admin-required" name="required" type="checkbox" />
      <label htmlFor="admin-required">Obligatoria</label>
    </div>

    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
