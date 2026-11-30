const RegisterForm = () => (
  <form className="form" noValidate>
    <div className="field">
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" autoComplete="name" />
    </div>

    <div className="field">
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        name="email"
        type="email"
        autoComplete="email"
        aria-describedby="register-email-help"
      />
      <p id="register-email-help" className="help">
        Usa tu correo institucional (@espe.edu.ec).
      </p>
    </div>

    <div className="field">
      <label htmlFor="register-career">Carrera</label>
      <select id="register-career" name="career" defaultValue="">
        <option value="" disabled>
          Elige tu carrera
        </option>
        <option value="software">Ingeniería de Software</option>
        <option value="ti">Tecnologías de la Información</option>
        <option value="telematica">Telemática</option>
      </select>
    </div>

    <button type="submit">Registrarme</button>
  </form>
);

export default RegisterForm;
