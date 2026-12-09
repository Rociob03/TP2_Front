import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "pixelarticons/react";

// Fila que se desliza de costado, con flechas flotantes para moverla.
// Cada flecha aparece solo si hay más títulos para ese lado.
export default function Carrusel({ children }) {
  const fila = useRef(null);
  const [puedeIzq, setPuedeIzq] = useState(false);
  const [puedeDer, setPuedeDer] = useState(false);

  // Revisa la posición del scroll para saber qué flechas mostrar
  const revisar = () => {
    const el = fila.current;
    if (!el) return;
    const margen = 16; // la fila puede quedar corrida unos píxeles por el "snap", eso no cuenta
    setPuedeIzq(el.scrollLeft > margen);
    setPuedeDer(el.scrollLeft + el.clientWidth < el.scrollWidth - margen);
  };

  useEffect(() => {
    const el = fila.current;
    revisar();
    el.addEventListener("scroll", revisar, { passive: true });
    // Si cambia el tamaño de la ventana o de la fila (por ejemplo, al cargar los pósters), vuelve a revisar
    const observador = new ResizeObserver(revisar);
    observador.observe(el);
    return () => {
      el.removeEventListener("scroll", revisar);
      observador.disconnect();
    };
  }, []);

  // Mueve la fila casi una pantalla entera para el lado elegido
  const mover = (lado) => {
    const el = fila.current;
    const sinAnimacion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: lado * el.clientWidth * 0.85, behavior: sinAnimacion ? "auto" : "smooth" });
  };

  return (
    <div className="carrusel-marco">
      {puedeIzq && (
        <button type="button" className="carrusel-flecha izq" aria-label="Ver anteriores" onClick={() => mover(-1)}>
          <ChevronLeft />
        </button>
      )}
      <ul className="carrusel" ref={fila}>
        {children}
      </ul>
      {puedeDer && (
        <button type="button" className="carrusel-flecha der" aria-label="Ver más" onClick={() => mover(1)}>
          <ChevronRight />
        </button>
      )}
    </div>
  );
}
