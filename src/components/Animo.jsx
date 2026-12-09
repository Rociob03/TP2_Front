import React from "react";
import { Sun, Coffee, Cloud, Fire, Moon, Heart } from "pixelarticons/react";
import { ANIMOS } from "../services/animo";
import { esNavidad, GorroNavidad } from "./Navidad";

const ICONOS = { alegre: Sun, tranqui: Coffee, sensible: Cloud, adrenalina: Fire, miedo: Moon, romantico: Heart };

// "¿Cómo te sentís hoy?": el socio elige un ánimo y Home muestra una fila de películas para ese ánimo
export default function Animo({ animo, onElegir }) {
  return (
    <section className="animo" aria-labelledby="animo-titulo">
      <div className="cartel-colgante cartel-neon c1">
        {esNavidad() && <GorroNavidad />}
        <h2 className="titulo" id="animo-titulo">¿Cómo te sentís hoy?</h2>
      </div>
      <div className="animo-botones">
        {Object.entries(ANIMOS).map(([id, { nombre }]) => {
          const Icono = ICONOS[id];
          return (
            <button key={id} type="button" className="btn animo-boton" aria-pressed={animo === id} onClick={() => onElegir(animo === id ? null : id)}>
              <Icono className="icono" />
              {nombre}
            </button>
          );
        })}
      </div>
      {animo && <p className="etiqueta animo-frase">{ANIMOS[animo].frase}</p>}
    </section>
  );
}
