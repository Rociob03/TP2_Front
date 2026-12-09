import React, { useEffect, useState } from "react";
import { BUENOS_AIRES, CLIMAS, obtenerClima } from "../services/clima";

let lugarElegido = BUENOS_AIRES; // se recuerda al cambiar de pestaña

// Clima actual: se vuelve a pedir cada 15 minutos
export function useClima() {
  const [lugar, setLugar] = useState(lugarElegido);
  const [clima, setClima] = useState(null);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    // Para mostrarlo en el final: agregar ?clima=tormenta (o lluvia, nieve...) a la dirección
    const prueba = new URLSearchParams(window.location.search).get("clima");
    if (Object.hasOwn(CLIMAS, prueba ?? "")) {
      // Con &hora=noche se ve la luna (ej: ?clima=lluvia&hora=noche)
      const deNoche = prueba === "noche" || new URLSearchParams(window.location.search).get("hora") === "noche";
      setClima({ tipo: prueba, temperatura: null, prueba: true, esDeDia: !deNoche });
      return;
    }
    const control = new AbortController();
    const actualizar = () =>
      obtenerClima(lugar, control.signal).then(setClima).catch((e) => {
        if (e.name !== "AbortError") console.warn(e);
      });
    actualizar();
    const id = setInterval(actualizar, 15 * 60 * 1000);
    return () => { clearInterval(id); control.abort(); };
  }, [lugar]);

  const usarUbicacion = () => {
    const fallo = () => setAviso("No pudimos usar tu ubicación. Seguimos con Buenos Aires.");
    if (!navigator.geolocation) return fallo();
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      lugarElegido = { lat: coords.latitude, lon: coords.longitude, lugar: "Tu zona" };
      setAviso("");
      setLugar(lugarElegido);
    }, fallo, { timeout: 10000 });
  };

  return { clima, lugar: lugar.lugar, aviso, usarUbicacion };
}

// Cantidad de cada elemento animado según el clima
const NUBES = { nublado: 3, lluvia: 2, tormenta: 2, nieve: 2 };
const GOTAS = { lluvia: 26, tormenta: 34, nieve: 22 };
const posicion = (i) => ({ "--x": `${(i * 37) % 100}%`, "--y": `${(i * 23) % 70}%`, "--d": `-${((i * 7) % 20) / 10}s` });

// Panel del clima: sol o luna según la hora, temperatura, animación y recomendación
export function PanelClima({ clima, lugar, aviso, usarUbicacion }) {
  const { tipo, esDeDia, temperatura, prueba } = clima;
  const { nombre, frase } = CLIMAS[tipo];
  const lista = (cantidad, clase) => Array.from({ length: cantidad }, (_, i) => <span key={`${clase}${i}`} className={clase} style={posicion(i)} />);
  return (
    <aside className={`clima-panel ${esDeDia ? "dia" : "noche"} t-${tipo}`} aria-label="Clima actual">
      <div className="clima-cielo" aria-hidden="true">
        <div className={esDeDia ? "clima-sol" : "clima-luna"} />
        {lista(tipo === "noche" ? 16 : 0, "estrella")}
        {lista(NUBES[tipo] || 0, "nube")}
        {lista(GOTAS[tipo] || 0, tipo === "nieve" ? "copo" : "gota")}
      </div>
      <div className="clima-datos">
        <p className="clima-temp">{temperatura === null ? "--" : temperatura}°</p>
        <p className="etiqueta">{nombre}{!esDeDia && tipo !== "noche" ? ", de noche" : ""}</p>
        <p className="etiqueta">{prueba ? "Modo prueba" : lugar}</p>
        <p className="clima-frase">{frase}</p>
        {!prueba && lugar !== "Tu zona" && <button className="btn" onClick={usarUbicacion}>Usar mi ubicación</button>}
        {aviso && <p className="etiqueta" role="status">{aviso}</p>}
        <a className="clima-fuente" href="https://open-meteo.com/" target="_blank" rel="noreferrer">Clima: Open-Meteo</a>
      </div>
    </aside>
  );
}
