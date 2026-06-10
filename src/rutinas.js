// ─── MOTOR DE RUTINAS SUGERIDAS (offline, sin API) ───────────────────────────
// Genera 3 rutinas personalizadas según perfil del usuario

import { EJERCICIOS_DB, COLORES } from "./data";

const EJ = EJERCICIOS_DB;
const ej = (id) => EJ.find(e => e.id === id);

// Helpers para filtrar por equipamiento
const tieneGym = (eq) => !eq || eq.toLowerCase().includes("gym") || eq.toLowerCase().includes("completo");
const tieneMancuernas = (eq) => tieneGym(eq) || eq?.toLowerCase().includes("mancuerna") || eq?.toLowerCase().includes("casa");
const esCasa = (eq) => eq?.toLowerCase().includes("casa") && !tieneGym(eq);

// Detectar lesiones
const tieneRodilla = (lesion) => lesion?.toLowerCase().includes("rodilla") || lesion?.toLowerCase().includes("tendinitis");
const tieneLumbar = (lesion) => lesion?.toLowerCase().includes("lumbar") || lesion?.toLowerCase().includes("espalda baja");
const tieneHombro = (lesion) => lesion?.toLowerCase().includes("hombro");

// IDs de ejercicios por deporte
const EJS_DEPORTE = {
  futbol:    ["fut01","fut02","fut03","fut04","fut05","fut06","fut07","fut08"],
  basquet:   ["bas01","bas02","bas03","bas04","bas05","bas06","bas07","bas08"],
  atletismo: ["atl01","atl02","atl03","atl04","atl05","atl06","atl07","atl08"],
  natacion:  ["nat01","nat02","nat03","nat04","nat05","nat06","nat07","nat08"],
  gym:       ["pot01","pot02","pot06","ff01","ff02","ff03","ff05"],
  ninguno:   [],
};

// Día específico de deporte
const diaDeporte = (deporte, color) => {
  const ids = EJS_DEPORTE[deporte] || [];
  if (ids.length === 0) return null;
  const nombres = { futbol:"Fuerza Fútbol", basquet:"Potencia Básquet", atletismo:"Potencia Atletismo", natacion:"Fuerza Natación", gym:"Potencia y Funcional" };
  return {
    id: `deporte-${Date.now()}`,
    nombre: nombres[deporte] || "Deporte",
    color,
    ejercicios: ids.filter(id=>ej(id)).map(id=>({...ej(id), objetivo:"4x6"}))
  };
};

// Ejercicios seguros de cuádriceps según lesión
const ejCuad = (lesion, eq) => {
  if (tieneRodilla(lesion)) return ["cu01","cu04","cu08"].filter(id=>ej(id));
  if (tieneGym(eq)) return ["cu02","cu03","cu07","cu06"];
  return ["cu06","cu09","cu08"];
};

const ejEspalda = (lesion, eq) => {
  if (tieneLumbar(lesion)) return ["es01","es02","es03","es06"];
  if (tieneGym(eq)) return ["es01","es02","es04","es06"];
  return ["es04","es02","es08"];
};

const ejHombros = (lesion, eq) => {
  if (tieneHombro(lesion)) return ["ho04","ho05","ho06"];
  if (tieneGym(eq)) return ["ho01","ho04","ho06"];
  return ["ho03","ho04","ho06"];
};

// Construir día con ejercicios
const dia = (nombre, color, ids, series="3x12") => ({
  id: `${nombre.toLowerCase().replace(/\s/g,"-")}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,
  nombre,
  color,
  ejercicios: ids.filter(id => ej(id)).map(id => ({ ...ej(id), objetivo: series }))
});

// ─── GENERADOR PRINCIPAL ──────────────────────────────────────────────────────
export function generarRutinas(perfil) {
  const { objetivo, dias: diasNum, equipamiento: eq, lesion, deporte } = perfil;
  const d = parseInt(diasNum) || 3;
  const obj = objetivo?.toLowerCase() || "";

  const esBajarGrasa = obj.includes("grasa") || obj.includes("bajar") || obj.includes("adelgazar") || obj.includes("perder");
  const esGanarMusculo = obj.includes("músculo") || obj.includes("musculo") || obj.includes("masa") || obj.includes("ganar") || obj.includes("volumen");
  const esFuerza = obj.includes("fuerza") || obj.includes("potencia") || obj.includes("strength");
  const esDefinicion = obj.includes("defin") || obj.includes("tonif") || obj.includes("marcar");
  const esRehabilitacion = obj.includes("rehab") || obj.includes("recuper") || obj.includes("lesión") || obj.includes("lesion");
  const esDeporte = obj.includes("deport") || obj.includes("rendimiento") || obj.includes("atletis") || obj.includes("funcional");
  const tieneDeporte = deporte && deporte !== "ninguno";

  const rutinas = [];

  // ── RUTINA 1: objetivo principal ──────────────────────────────────────────
  if (esBajarGrasa) rutinas.push(generarRutinaBajarGrasa(d, eq, lesion));
  else if (esGanarMusculo) rutinas.push(generarRutinaGanarMusculo(d, eq, lesion));
  else if (esFuerza) rutinas.push(generarRutinaFuerza(d, eq, lesion));
  else if (esDefinicion) rutinas.push(generarRutinaDefinicion(d, eq, lesion));
  else if (esRehabilitacion) rutinas.push(generarRutinaRehabilitacion(d, eq, lesion));
  else if (esDeporte) rutinas.push(generarRutinaDeportiva(d, eq, lesion));
  else rutinas.push(generarRutinaMantenimiento(d, eq, lesion));

  // ── RUTINA 2: complementaria ──────────────────────────────────────────────
  if (esBajarGrasa || esDefinicion) rutinas.push(generarRutinaDefinicion(d, eq, lesion));
  else if (esGanarMusculo || esFuerza) rutinas.push(generarRutinaFuerza(d, eq, lesion));
  else rutinas.push(generarRutinaGanarMusculo(d, eq, lesion));

  // ── RUTINA 3: equilibrada ─────────────────────────────────────────────────
  rutinas.push(generarRutinaEquilibrada(d, eq, lesion));

  // ── Si tiene deporte: agregar día de deporte a cada rutina ────────────────
  if (tieneDeporte) {
    rutinas.forEach((r, i) => {
      const color = [COLORES[0], COLORES[1], COLORES[2]][i];
      const dDep = diaDeporte(deporte, color);
      if (dDep && r.dias.length < 6) {
        r.dias.push(dDep);
      }
    });
  }

  const configs = [
    { etiqueta:"⭐ Recomendada para vos", color:COLORES[0], desc:describirObjetivo(obj) },
    { etiqueta:"💡 Alternativa",          color:COLORES[1], desc:"Enfoque complementario" },
    { etiqueta:"⚖️ Equilibrada",          color:COLORES[2], desc:"Cuerpo completo balanceado" },
  ];

  return rutinas.map((r, i) => ({
    ...r,
    etiqueta: configs[i].etiqueta,
    colorEtiqueta: configs[i].color,
    descripcion: configs[i].desc,
    dias: r.dias.map(d => ({ ...d, color: configs[i].color }))
  }));
}

function describirObjetivo(obj) {
  if (obj.includes("grasa") || obj.includes("bajar")) return "Quema de grasa + cardio";
  if (obj.includes("músculo") || obj.includes("masa")) return "Hipertrofia y volumen";
  if (obj.includes("fuerza")) return "Fuerza máxima progresiva";
  if (obj.includes("defin") || obj.includes("tonif")) return "Definición muscular";
  if (obj.includes("rehab")) return "Recuperación y movilidad";
  if (obj.includes("deport")) return "Rendimiento y funcionalidad";
  return "Salud y bienestar general";
}

// ─── PLANTILLAS DE RUTINAS ────────────────────────────────────────────────────

function generarRutinaBajarGrasa(d, eq, lesion) {
  const dias = [];
  const series = "4x15";

  if (d >= 2) {
    dias.push(dia("Tren Superior A", COLORES[0], [
      "pe02","pe07","es02","ho04","tr01","bi03","co01","ca01"
    ].slice(0,6), series));
  }
  if (d >= 2) {
    dias.push(dia("Tren Inferior A", COLORES[0], [
      ...ejCuad(lesion,eq).slice(0,2), "gl01","is01","pa01","co05","ca02"
    ].slice(0,6), series));
  }
  if (d >= 3) {
    dias.push(dia("Cardio + Core", COLORES[0], [
      "ca01","ca02","co01","co02","co05","co06","co07","co08"
    ].slice(0,6), "3x20"));
  }
  if (d >= 4) {
    dias.push(dia("Tren Superior B", COLORES[0], [
      "pe04","es04",...ejHombros(lesion,eq).slice(0,1),"tr02","bi02","co08","ca03"
    ].slice(0,6), series));
  }
  if (d >= 5) {
    dias.push(dia("Tren Inferior B", COLORES[0], [
      ...ejCuad(lesion,eq).slice(0,2),"gl03","is02","pa03","co04","ca01"
    ].slice(0,6), series));
  }
  if (d >= 6) {
    dias.push(dia("Full Body Cardio", COLORES[0], [
      "ca04","ca05","co01","co06","gl02","pe09","es08"
    ].slice(0,5), "3x15"));
  }

  return { nombre: "Quema de Grasa", dias: dias.slice(0, d) };
}

function generarRutinaGanarMusculo(d, eq, lesion) {
  const dias = [];
  const series = "4x10";

  if (d >= 2) {
    dias.push(dia("Pecho + Tríceps", COLORES[1], [
      tieneGym(eq)?"pe01":"pe03",
      "pe04","pe07","tr01","tr02",tieneLumbar(lesion)?"tr05":"tr03"
    ], series));
  }
  if (d >= 2) {
    dias.push(dia("Espalda + Bíceps", COLORES[1], [
      ...ejEspalda(lesion,eq).slice(0,3),"bi01","bi03","bi04"
    ], series));
  }
  if (d >= 3) {
    dias.push(dia("Piernas + Glúteos", COLORES[1], [
      ...ejCuad(lesion,eq).slice(0,2),"gl01","is01","pa01","co01"
    ], series));
  }
  if (d >= 4) {
    dias.push(dia("Hombros + Core", COLORES[1], [
      ...ejHombros(lesion,eq),"co05","co06","co07"
    ].slice(0,6), series));
  }
  if (d >= 5) {
    dias.push(dia("Full Body", COLORES[1], [
      "pe02",...ejEspalda(lesion,eq).slice(0,1),...ejCuad(lesion,eq).slice(0,1),
      "gl01","bi02","tr01","co01"
    ].slice(0,6), "3x12"));
  }
  if (d >= 6) {
    dias.push(dia("Brazos + Core", COLORES[1], [
      "bi01","bi06","bi03","tr01","tr02","co05","co06"
    ].slice(0,6), series));
  }

  return { nombre: "Ganancia Muscular", dias: dias.slice(0, d) };
}

function generarRutinaFuerza(d, eq, lesion) {
  const dias = [];
  const series = "5x5";

  if (d >= 2) {
    dias.push(dia("Empuje", COLORES[2], [
      tieneGym(eq)?"pe01":"pe03",
      tieneGym(eq)?"pe02":"pe04",
      ...ejHombros(lesion,eq).slice(0,1),"tr01","tr03","co01"
    ].slice(0,5), series));
  }
  if (d >= 2) {
    dias.push(dia("Tirón + Bisagra", COLORES[2], [
      ...ejEspalda(lesion,eq).slice(0,2),
      tieneLumbar(lesion)?"gl06":"gl05",
      "bi03","bi01","co02"
    ].slice(0,5), series));
  }
  if (d >= 3) {
    dias.push(dia("Piernas Fuerza", COLORES[2], [
      ...ejCuad(lesion,eq).slice(0,2),"gl01","is01","pa01","co04"
    ].slice(0,5), series));
  }
  if (d >= 4) {
    dias.push(dia("Upper Fuerza", COLORES[2], [
      "pe03","es05",...ejHombros(lesion,eq).slice(0,1),"bi03","tr03","co07"
    ].slice(0,5), "4x6"));
  }
  if (d >= 5) {
    dias.push(dia("Lower Fuerza", COLORES[2], [
      ...ejCuad(lesion,eq).slice(0,2),"gl05","is04","pa01","co01"
    ].slice(0,5), "4x6"));
  }
  if (d >= 6) {
    dias.push(dia("Técnica + Core", COLORES[2], [
      "co01","co02","co04","co07","es09","gl02"
    ], "4x8"));
  }

  return { nombre: "Fuerza Progresiva", dias: dias.slice(0, d) };
}

function generarRutinaDefinicion(d, eq, lesion) {
  const dias = [];
  const series = "4x12";

  if (d >= 2) {
    dias.push(dia("Push Definición", COLORES[3], [
      "pe04","pe07","pe08",...ejHombros(lesion,eq).slice(0,1),"tr01","tr04"
    ].slice(0,5), series));
  }
  if (d >= 2) {
    dias.push(dia("Pull Definición", COLORES[3], [
      ...ejEspalda(lesion,eq).slice(0,2),"bi05","bi04","bi06","co05"
    ].slice(0,5), series));
  }
  if (d >= 3) {
    dias.push(dia("Legs Definición", COLORES[3], [
      ...ejCuad(lesion,eq).slice(0,2),"gl03","gl04","is02","pa03"
    ].slice(0,5), series));
  }
  if (d >= 4) {
    dias.push(dia("Cardio + Abs", COLORES[3], [
      "ca01","ca02","co05","co06","co07","co08"
    ].slice(0,5), "3x20"));
  }
  if (d >= 5) {
    dias.push(dia("Full Body Circuito", COLORES[3], [
      "pe09","es08","cu09","gl01","bi02","tr05","co01"
    ].slice(0,6), "3x15"));
  }
  if (d >= 6) {
    dias.push(dia("Cardio Activo", COLORES[3], [
      "ca03","ca05","co02","co04","gl02","is03"
    ].slice(0,5), "3x15"));
  }

  return { nombre: "Definición Muscular", dias: dias.slice(0, d) };
}

function generarRutinaRehabilitacion(d, eq, lesion) {
  const dias = [];

  dias.push(dia("Movilidad + Core", COLORES[4], [
    "co01","co02","co04","ho06","es09","pa01"
  ].slice(0,5), "3x12"));

  if (d >= 2) {
    dias.push(dia("Tren Superior Suave", COLORES[4], [
      "pe04","ho04","ho05","ho06","es06","bi04","tr04"
    ].slice(0,5), "3x12"));
  }
  if (d >= 3) {
    dias.push(dia("Tren Inferior Suave", COLORES[4], [
      tieneRodilla(lesion)?"cu01":"cu08",
      tieneRodilla(lesion)?"cu04":"cu09",
      "gl03","gl04","is02","pa01"
    ].slice(0,5), "3x12"));
  }
  if (d >= 4) {
    dias.push(dia("Cardio Bajo Impacto", COLORES[4], [
      "ca01","ca02","co01","co04","es06","ho06"
    ].slice(0,5), "3x15"));
  }
  if (d >= 5) {
    dias.push(dia("Estabilidad", COLORES[4], [
      "co01","co02","co04","gl02","ho05","es09"
    ].slice(0,5), "3x12"));
  }
  if (d >= 6) {
    dias.push(dia("Recuperación Activa", COLORES[4], [
      "ca01","co01","co02","pa01","ho06","es06"
    ].slice(0,5), "2x12"));
  }

  return { nombre: "Rehabilitación y Recuperación", dias: dias.slice(0, d) };
}

function generarRutinaDeportiva(d, eq, lesion) {
  const dias = [];

  if (d >= 2) {
    dias.push(dia("Potencia Tren Superior", COLORES[5], [
      "pe09",...ejHombros(lesion,eq).slice(0,1),"es05","es08","bi03","tr03","co07"
    ].slice(0,5), "4x8"));
  }
  if (d >= 2) {
    dias.push(dia("Potencia Tren Inferior", COLORES[5], [
      ...ejCuad(lesion,eq).slice(0,2),"gl01","gl05","is04","pa01","co04"
    ].slice(0,5), "4x8"));
  }
  if (d >= 3) {
    dias.push(dia("Core + Estabilidad", COLORES[5], [
      "co01","co02","co03","co04","co07","es09","ho06"
    ].slice(0,6), "4x12"));
  }
  if (d >= 4) {
    dias.push(dia("Fuerza Explosiva", COLORES[5], [
      "cu05","gl05","es05","pe03","tr03","bi03","co01"
    ].filter(id=>!tieneRodilla(lesion)||id!=="cu05").slice(0,5), "5x5"));
  }
  if (d >= 5) {
    dias.push(dia("Resistencia Muscular", COLORES[5], [
      "ca04","ca05","co01","co06","gl01","es02","pe07"
    ].slice(0,5), "3x20"));
  }
  if (d >= 6) {
    dias.push(dia("Cardio + Movilidad", COLORES[5], [
      "ca01","ca03","co02","co04","ho06","es09"
    ].slice(0,5), "3x15"));
  }

  return { nombre: "Rendimiento Deportivo", dias: dias.slice(0, d) };
}

function generarRutinaEquilibrada(d, eq, lesion) {
  const dias = [];

  if (d <= 3) {
    dias.push(dia("Full Body A", COLORES[2], [
      tieneGym(eq)?"pe02":"pe04",
      ...ejEspalda(lesion,eq).slice(0,1),
      ...ejCuad(lesion,eq).slice(0,1),
      "gl01","bi03","tr01","co01"
    ].slice(0,6), "3x12"));

    if (d >= 2) dias.push(dia("Full Body B", COLORES[2], [
      "pe07",...ejEspalda(lesion,eq).slice(1,2),
      ...ejCuad(lesion,eq).slice(1,2),
      "gl03",...ejHombros(lesion,eq).slice(0,1),"co05"
    ].slice(0,6), "3x12"));

    if (d >= 3) dias.push(dia("Full Body C + Cardio", COLORES[2], [
      "pe09","es08",...ejCuad(lesion,eq).slice(0,1),"gl05","is01","co07","ca01"
    ].slice(0,6), "3x12"));
  } else {
    dias.push(dia("Pecho + Hombros + Tríceps", COLORES[2], [
      tieneGym(eq)?"pe01":"pe03","pe07",
      ...ejHombros(lesion,eq).slice(0,1),"tr01","tr02","co01"
    ].slice(0,5), "3x12"));

    dias.push(dia("Espalda + Bíceps", COLORES[2], [
      ...ejEspalda(lesion,eq).slice(0,3),"bi01","bi03","co05"
    ].slice(0,5), "3x12"));

    dias.push(dia("Piernas + Glúteos", COLORES[2], [
      ...ejCuad(lesion,eq).slice(0,2),"gl01","is01","pa01","co02"
    ].slice(0,5), "3x12"));

    if (d >= 4) dias.push(dia("Hombros + Core + Cardio", COLORES[2], [
      ...ejHombros(lesion,eq),"co06","co07","ca01"
    ].slice(0,5), "3x15"));

    if (d >= 5) dias.push(dia("Full Body + Cardio", COLORES[2], [
      "pe04",...ejEspalda(lesion,eq).slice(0,1),...ejCuad(lesion,eq).slice(0,1),"gl01","bi02","co01","ca02"
    ].slice(0,6), "3x12"));

    if (d >= 6) dias.push(dia("Brazos + Core", COLORES[2], [
      "bi04","bi06","bi05","tr02","tr04","co05","co07"
    ].slice(0,5), "3x12"));
  }

  return { nombre: "Rutina Equilibrada", dias: dias.slice(0, d) };
}

function generarRutinaMantenimiento(d, eq, lesion) {
  return generarRutinaEquilibrada(d, eq, lesion);
}
