import React, { useEffect, useState } from "react";

// Cada estilo cambia los colores de acento (definidos en index.css con [data-estilo="..."])
const ESTILOS = [
  { id: "synthwave", nombre: "Synthwave", c1: "#00E5FF", c2: "#FF5E9C" },
  { id: "arcade", nombre: "Arcade", c1: "#B6F13B", c2: "#FF6B35" },
  { id: "atardecer", nombre: "Atardecer", c1: "#FFB347", c2: "#FF5E8A" },
];
const CLAVE = "reelclub-estilo";

export function SelectorEstilo() {
  const [estilo, setEstilo] = useState(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      return ESTILOS.some((e) => e.id === guardado) ? guardado : "synthwave";
    } catch {
      return "synthwave";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.estilo = estilo;
    try { localStorage.setItem(CLAVE, estilo); } catch { /* sin almacenamiento: solo dura esta visita */ }
  }, [estilo]);

  return (
    <div className="selector-estilo" role="group" aria-label="Estilo de la página">
      <span className="etiqueta">Estilo</span>
      {ESTILOS.map(({ id, nombre, c1, c2 }) => (
        <button key={id} type="button" className="estilo-opcion" title={nombre} aria-label={`Estilo ${nombre}`} aria-pressed={estilo === id} onClick={() => setEstilo(id)}>
          <span className="estilo-punto" style={{ "--c1": c1, "--c2": c2 }} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
