import React from "react";
export default function Cargando() {
  return (
    <div className="vhs" role="status" aria-live="polite">
      <p className="etiqueta">Rebobinando...</p>
      <div className="vhs-barra"><span /></div>
    </div>
  );
}
