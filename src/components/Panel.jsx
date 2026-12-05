import { useId } from "react";

// 03-11: Panel recibe solo title y children; su id lo genera React con useId,
// así se puede usar varias veces sin repetir id.
const Panel = ({ title, children }) => {
  const titleId = useId();

  return (
    <section className="panel" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </section>
  );
};

export default Panel;
