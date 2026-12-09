// Clima actual con Open-Meteo (https://open-meteo.com/): no necesita clave.
export const BUENOS_AIRES = { lat: -34.6, lon: -58.38, lugar: "Buenos Aires" };

// generos: códigos de género de películas en TMDB ("|" significa "uno u otro")
export const CLIMAS = {
  despejado: { nombre: "Despejado", frase: "Día lindo para una aventura", generos: "12|35" },
  noche: { nombre: "Noche despejada", frase: "Función trasnoche de misterio", generos: "9648|53" },
  nublado: { nombre: "Nublado", frase: "Ideal para un drama", generos: "18" },
  lluvia: { nombre: "Lluvia", frase: "Plan de manta y romance", generos: "10749" },
  tormenta: { nombre: "Tormenta", frase: "Noche de terror", generos: "27" },
  nieve: { nombre: "Nieve", frase: "Fantasía para entrar en calor", generos: "14|10751" },
};

// Traduce el código del clima (estándar WMO) a uno de los tipos de arriba
function tipoDesde(codigo, esDeDia) {
  if (codigo >= 95) return "tormenta";
  if ((codigo >= 71 && codigo <= 77) || codigo === 85 || codigo === 86) return "nieve";
  if (codigo >= 51) return "lluvia";
  if (codigo >= 2) return "nublado";
  return esDeDia ? "despejado" : "noche";
}

export async function obtenerClima({ lat, lon }, signal) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day`;
  const respuesta = await fetch(url, { signal });
  if (!respuesta.ok) throw new Error("No se pudo consultar el clima.");
  const { current } = await respuesta.json();
  const esDeDia = current.is_day === 1;
  return { temperatura: Math.round(current.temperature_2m), tipo: tipoDesde(current.weather_code, esDeDia), esDeDia };
}
