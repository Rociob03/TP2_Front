import React from "react";
// Decoración navideña: se activa sola en diciembre. Para verla otro mes, agregar ?navidad=si a la dirección.
export const esNavidad = () =>
  new Date().getMonth() === 11 || new URLSearchParams(window.location.search).get("navidad") === "si";

// Guirnalda verde con adornos que parpadean
export function Luces({ cantidad = 14 }) {
  return (
    <div className="luces" aria-hidden="true">
      {Array.from({ length: cantidad }, (_, i) => <i key={i} style={{ "--n": i }} />)}
    </div>
  );
}

// Gorro de Papá Noel sobre el logo
export const GorroNavidad = () => <span className="gorro" aria-hidden="true" />;
