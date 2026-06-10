// ─── BANCO DE MOVILIDAD Y CORE ────────────────────────────────────────────────
// Calentamiento y enfriamiento adaptados al día y al perfil del usuario

// ── MOVILIDAD PRE-ENTRENAMIENTO (calentamiento) ───────────────────────────────
export const MOVILIDAD_PRE = {

  // Para días de EMPUJE (pecho, hombros, tríceps)
  empuje: [
    { id:"mp01", nombre:"Rotaciones de hombro con banda o sin", duracion:"2 min", desc:"Circulos lentos hacia adelante y atrás" },
    { id:"mp02", nombre:"Apertura de pecho en pared (doorway stretch)", duracion:"30s × 2", desc:"Apoyá el brazo en la pared y girá el cuerpo" },
    { id:"mp03", nombre:"Retracción escapular activa", duracion:"2×15 reps", desc:"Juntá y separás las escápulas controlando" },
    { id:"mp04", nombre:"Elevaciones frontales y laterales livianas", duracion:"2×12 reps", desc:"Con mancuerna muy liviana, activa el manguito" },
    { id:"mp05", nombre:"Push-up excéntrico lento (3 seg bajando)", duracion:"2×8 reps", desc:"Prepara el pecho y tríceps para la carga" },
    { id:"mp06", nombre:"Círculos de muñeca y codo", duracion:"1 min", desc:"Movilidad de articulaciones de apoyo" },
  ],

  // Para días de TRACCIÓN (espalda, bíceps)
  traccion: [
    { id:"mt01", nombre:"Cat-Cow (columna en cuatro apoyos)", duracion:"1.5 min", desc:"10 reps lentas, movilizando toda la columna" },
    { id:"mt02", nombre:"Retracción escapular con banda", duracion:"2×15 reps", desc:"Activa los romboides y trapecio medio" },
    { id:"mt03", nombre:"Chin tuck parado contra pared", duracion:"2×10 reps", desc:"Alinea la columna cervical" },
    { id:"mt04", nombre:"Rotación torácica en el piso", duracion:"30s c/lado", desc:"Acostado de lado, rota el torso hacia arriba" },
    { id:"mt05", nombre:"Jalones livianos con banda (activación)", duracion:"2×15 reps", desc:"Prepara el dorsal para el entreno" },
    { id:"mt06", nombre:"Apertura de cadena posterior", duracion:"1 min", desc:"Inclinación hacia adelante suave, rodillas semiflex" },
  ],

  // Para días de PIERNAS / CUÁDRICEPS
  piernas: [
    { id:"mpi01", nombre:"Sentadilla de goblet con pausa abajo", duracion:"2×10 reps", desc:"Con pesa o sin ella, 3 segundos abajo" },
    { id:"mpi02", nombre:"Hip flexor lunge stretch", duracion:"45s c/lado", desc:"Zancada estática, rodilla trasera en el piso" },
    { id:"mpi03", nombre:"Movilidad de tobillo en pared", duracion:"10 reps c/lado", desc:"Rodilla toca la pared moviendo el tobillo" },
    { id:"mpi04", nombre:"Caminata de pato (duck walk)", duracion:"2×10 pasos", desc:"Mantené la posición baja mientras avanzás" },
    { id:"mpi05", nombre:"Rotación interna y externa de cadera en piso", duracion:"1 min", desc:"Sentado, girás la pierna hacia adentro y afuera" },
    { id:"mpi06", nombre:"Leg swing frontal y lateral", duracion:"10 reps c/lado", desc:"Movimiento de péndulo controlado de la pierna" },
  ],

  // Para días de GLÚTEOS / ISQUIOS
  gluteos: [
    { id:"mg01", nombre:"Glute bridge con pausa (activación)", duracion:"2×15 reps", desc:"Aprieta el glúteo arriba y mantené 2 seg" },
    { id:"mg02", nombre:"Clamshell con banda", duracion:"2×15 c/lado", desc:"Activa el glúteo medio antes de cargar" },
    { id:"mg03", nombre:"90/90 hip stretch", duracion:"1 min c/lado", desc:"Sentado en el piso con piernas en 90° doble" },
    { id:"mg04", nombre:"Peso muerto rumano sin peso (técnica)", duracion:"2×10 reps", desc:"Bisagra de cadera perfecta, sin carga" },
    { id:"mg05", nombre:"Pigeon pose dinámico", duracion:"45s c/lado", desc:"Estiramiento de rotadores externos de cadera" },
    { id:"mg06", nombre:"Nordics excéntricos suaves (iniciación)", duracion:"2×5 reps", desc:"Bajada lenta controlando el isquio" },
  ],

  // Full body / día combinado
  fullbody: [
    { id:"mfb01", nombre:"Jumping jacks o trote suave", duracion:"2 min", desc:"Eleva la temperatura corporal general" },
    { id:"mfb02", nombre:"World's greatest stretch", duracion:"5 reps c/lado", desc:"Zancada + rotación torácica + apertura de cadera" },
    { id:"mfb03", nombre:"Inch worm", duracion:"8 reps", desc:"Desde parado, bajás las manos al piso y avanzás" },
    { id:"mfb04", nombre:"Sentadilla con rotación", duracion:"2×10 reps", desc:"Al subir, rotás el torso y extendés el brazo" },
    { id:"mfb05", nombre:"Hip circle (círculo de cadera)", duracion:"10 reps c/lado", desc:"Círculos amplios de cadera en posición de zancada" },
    { id:"mfb06", nombre:"Jumping jacks o saltos suaves", duracion:"1 min", desc:"Finaliza el calentamiento activando todo el cuerpo" },
  ],

  // Cardio
  cardio: [
    { id:"mc01", nombre:"Marcha activa en el lugar", duracion:"2 min", desc:"Levantá las rodillas al caminar" },
    { id:"mc02", nombre:"Círculos de tobillo y cadera", duracion:"1 min", desc:"Moviliza las articulaciones principales" },
    { id:"mc03", nombre:"Estiramiento dinámico de cuádriceps", duracion:"10 reps c/lado", desc:"Parado, llevás el talón al glúteo caminando" },
    { id:"mc04", nombre:"Leg swing y arm swing", duracion:"1 min", desc:"Péndulos de brazo y pierna para soltar cadenas" },
  ],
};

// ── CORE ADAPTADO AL DÍA ──────────────────────────────────────────────────────
export const CORE_POR_DIA = {
  empuje: [
    { id:"ce01", nombre:"Hollow body hold", duracion:"3×20s", desc:"Tumbado, espalda baja pegada al piso, brazos y piernas a 45°" },
    { id:"ce02", nombre:"Dead bug (brazo y pierna opuestos)", duracion:"3×10 c/lado", desc:"Columna neutral, movimiento lento y controlado" },
    { id:"ce03", nombre:"Pallof press (antirotación)", duracion:"3×12 c/lado", desc:"Con banda o polea, resistí la rotación" },
    { id:"ce04", nombre:"Plancha con toque de hombro", duracion:"3×10 c/lado", desc:"En posición de plancha, tocás el hombro opuesto" },
  ],
  traccion: [
    { id:"ct01", nombre:"Plancha frontal", duracion:"3×30s", desc:"Cuerpo recto, activa abdomen y glúteos" },
    { id:"ct02", nombre:"Plancha lateral", duracion:"3×20s c/lado", desc:"Apoya en el antebrazo, cadera arriba" },
    { id:"ct03", nombre:"Bird dog", duracion:"3×10 c/lado", desc:"En cuatro apoyos, extendés brazo y pierna opuestos" },
    { id:"ct04", nombre:"Superman hold", duracion:"3×15 reps", desc:"Boca abajo, levantás brazos y piernas a la vez" },
  ],
  piernas: [
    { id:"cpi01", nombre:"Crunch en máquina o en piso", duracion:"3×15 reps", desc:"Contracción abdominal controlada" },
    { id:"cpi02", nombre:"Elevación de piernas colgado o en piso", duracion:"3×12 reps", desc:"Piernas rectas, sin balanceo" },
    { id:"cpi03", nombre:"Rueda abdominal (ab wheel)", duracion:"3×8 reps", desc:"Salida lenta, vuelta controlada" },
    { id:"cpi04", nombre:"Plancha con rodilla al pecho", duracion:"3×10 c/lado", desc:"Mountain climber lento" },
  ],
  gluteos: [
    { id:"cg01", nombre:"Glute bridge con crunch simultáneo", duracion:"3×15 reps", desc:"Cadera arriba + contracción abdominal" },
    { id:"cg02", nombre:"Plancha lateral con abducción", duracion:"3×12 c/lado", desc:"En plancha lateral, levantás la pierna de arriba" },
    { id:"cg03", nombre:"Dead bug", duracion:"3×10 c/lado", desc:"Estabiliza lumbar mientras movés extremidades" },
    { id:"cg04", nombre:"Crunch en polea alta", duracion:"3×15 reps", desc:"Contracción de todo el recto abdominal" },
  ],
  fullbody: [
    { id:"cfb01", nombre:"Plancha frontal", duracion:"3×30s", desc:"Cuerpo recto y activo" },
    { id:"cfb02", nombre:"Crunch en máquina", duracion:"3×15 reps", desc:"Contracción controlada" },
    { id:"cfb03", nombre:"Pallof press", duracion:"3×12 c/lado", desc:"Antirotación con banda o polea" },
    { id:"cfb04", nombre:"Hollow body", duracion:"3×20s", desc:"Control de la zona media completa" },
  ],
  cardio: [
    { id:"cca01", nombre:"Plancha frontal", duracion:"3×30s", desc:"Estabilidad de columna" },
    { id:"cca02", nombre:"Crunch bicicleta", duracion:"3×20 reps", desc:"Codo al lado contrario lento" },
  ],
};

// ── MOVILIDAD POST-ENTRENAMIENTO (enfriamiento/estiramiento) ──────────────────
export const MOVILIDAD_POST = {
  empuje: [
    { id:"epe01", nombre:"Doorway chest stretch", duracion:"45s × 2", desc:"Abrí los brazos en la puerta y empujá suavemente" },
    { id:"epe02", nombre:"Triceps overhead stretch", duracion:"30s c/lado", desc:"Brazo doblado detrás de la cabeza, empujá con la mano" },
    { id:"epe03", nombre:"Cross-body shoulder stretch", duracion:"30s c/lado", desc:"Traés el brazo al pecho y lo empujás con el otro" },
    { id:"epe04", nombre:"Child's pose con brazos al frente", duracion:"1 min", desc:"Estira la espalda alta y hombros" },
    { id:"epe05", nombre:"Respiración diafragmática", duracion:"2 min", desc:"4 seg inhala, 4 mantén, 4 exhala" },
  ],
  traccion: [
    { id:"ete01", nombre:"Doorway lat stretch (costados)", duracion:"45s c/lado", desc:"Agarrás el marco y te inclinás a un lado" },
    { id:"ete02", nombre:"Biceps wall stretch", duracion:"30s c/lado", desc:"Palma apoyada en pared, rotás el cuerpo" },
    { id:"ete03", nombre:"Child's pose clásico", duracion:"1.5 min", desc:"Rodillas al piso, brazos al frente, frente abajo" },
    { id:"ete04", nombre:"Thread the needle", duracion:"30s c/lado", desc:"En cuatro apoyos, pasás un brazo por abajo" },
    { id:"ete05", nombre:"Respiración profunda", duracion:"2 min", desc:"Cierra el sistema nervioso" },
  ],
  piernas: [
    { id:"epi01", nombre:"Quad stretch parado", duracion:"45s c/lado", desc:"Talón al glúteo, rodilla apuntando al piso" },
    { id:"epi02", nombre:"Hamstring stretch acostado", duracion:"45s c/lado", desc:"Pierna al techo con banda o toalla" },
    { id:"epi03", nombre:"Hip flexor lunge pasivo", duracion:"1 min c/lado", desc:"Rodilla atrás en el piso, incliná la cadera hacia adelante" },
    { id:"epi04", nombre:"Calf stretch en pared", duracion:"45s c/lado", desc:"Punta del pie en la pared, talón en el piso" },
    { id:"epi05", nombre:"Pigeon pose pasivo", duracion:"1.5 min c/lado", desc:"El más completo para cadera y cuádriceps" },
  ],
  gluteos: [
    { id:"eg01", nombre:"Figure 4 stretch (supino)", duracion:"1 min c/lado", desc:"Tobillo apoyado en la rodilla contraria, acostado" },
    { id:"eg02", nombre:"Pigeon pose pasivo", duracion:"1.5 min c/lado", desc:"Glúteo, rotadores externos y cadera" },
    { id:"eg03", nombre:"Hamstring stretch acostado con banda", duracion:"45s c/lado", desc:"Pierna recta, tirás suavemente hacia vos" },
    { id:"eg04", nombre:"Lumbar twist (rotación de columna)", duracion:"45s c/lado", desc:"Acostado, rodilla al piso del lado contrario" },
    { id:"eg05", nombre:"Respiración diafragmática", duracion:"2 min", desc:"Activa el sistema parasimpático" },
  ],
  fullbody: [
    { id:"efb01", nombre:"Child's pose", duracion:"1 min", desc:"Elongación general de la columna" },
    { id:"efb02", nombre:"Figure 4 stretch", duracion:"45s c/lado", desc:"Cadera y glúteos" },
    { id:"efb03", nombre:"Doorway chest stretch", duracion:"45s", desc:"Pecho y hombros" },
    { id:"efb04", nombre:"Quad stretch parado", duracion:"30s c/lado", desc:"Cuádriceps y rodilla" },
    { id:"efb05", nombre:"Respiración diafragmática", duracion:"2 min", desc:"Cierra la sesión" },
  ],
  cardio: [
    { id:"eca01", nombre:"Marcha suave decreciente", duracion:"3 min", desc:"Bajá gradualmente la intensidad" },
    { id:"eca02", nombre:"Calf stretch en pared", duracion:"45s c/lado", desc:"Pantorrillas y tendón de Aquiles" },
    { id:"eca03", nombre:"Quad stretch parado", duracion:"45s c/lado", desc:"Cuádriceps" },
    { id:"eca04", nombre:"Hamstring stretch de pie", duracion:"45s c/lado", desc:"Inclinación con pierna extendida" },
    { id:"eca05", nombre:"Respiración diafragmática", duracion:"2 min", desc:"Recuperación del ritmo cardíaco" },
  ],
};

// ── MOVILIDAD ESPECIAL POR DEPORTE ────────────────────────────────────────────
export const MOVILIDAD_DEPORTE = {
  futbol: {
    pre: [
      { id:"mfd01", nombre:"Carrera de talones y puntas", duracion:"2×20m", desc:"Activa la cadena posterior y anterior" },
      { id:"mfd02", nombre:"Lateral shuffle", duracion:"2×20m", desc:"Movilidad lateral de cadera y tobillo" },
      { id:"mfd03", nombre:"Hip circle en apoyo", duracion:"10 c/lado", desc:"Cadera esencial para el gesto del fútbol" },
      { id:"mfd04", nombre:"Leg swing frontal y lateral", duracion:"10 c/lado", desc:"Simula el gesto de patear" },
    ],
    post: [
      { id:"efd01", nombre:"Pigeon pose", duracion:"1.5 min c/lado", desc:"Descarga la cadera post partido o entreno" },
      { id:"efd02", nombre:"Calf raise excéntrico suave", duracion:"2×10", desc:"Previene sobrecarga del sóleo" },
      { id:"efd03", nombre:"Figure 4 en pared", duracion:"1 min c/lado", desc:"Glúteo y rotadores externos" },
    ],
  },
  basquet: {
    pre: [
      { id:"mfb01", nombre:"Jumping jacks + saltos suaves", duracion:"2 min", desc:"Activa tobillo y rodilla" },
      { id:"mfb02", nombre:"Lateral lunge dinámico", duracion:"10 c/lado", desc:"Movilidad lateral de cadera" },
      { id:"mfb03", nombre:"Shoulder circles y arm cross", duracion:"1 min", desc:"Prepara hombro y muñeca para el tiro" },
      { id:"mfb04", nombre:"Sentadilla con rotación y extensión", duracion:"2×10", desc:"Patrón de movimiento del básquet" },
    ],
    post: [
      { id:"efb01", nombre:"Calf stretch en pared", duracion:"45s c/lado", desc:"Tobillo y pantorrilla post juego" },
      { id:"efb02", nombre:"Hip flexor stretch", duracion:"1 min c/lado", desc:"Descarga la cadera" },
      { id:"efb03", nombre:"Doorway chest stretch", duracion:"45s", desc:"Hombros post tiro y defensa" },
    ],
  },
  atletismo: {
    pre: [
      { id:"mfa01", nombre:"Trote suave progresivo", duracion:"5 min", desc:"Base del calentamiento de atletismo" },
      { id:"mfa02", nombre:"High knees y butt kicks", duracion:"2×20m", desc:"Activa cadera y rodilla" },
      { id:"mfa03", nombre:"A-skip y B-skip", duracion:"2×20m", desc:"Coordinación y activación de cadena posterior" },
      { id:"mfa04", nombre:"Leg swing frontal y lateral", duracion:"10 c/lado", desc:"Movilidad de cadera para la zancada" },
    ],
    post: [
      { id:"efa01", nombre:"Hamstring stretch acostado", duracion:"1 min c/lado", desc:"Isquiotibiales post carrera" },
      { id:"efa02", nombre:"Calf stretch en pared", duracion:"45s c/lado", desc:"Pantorrilla y Aquiles" },
      { id:"efa03", nombre:"Hip flexor lunge pasivo", duracion:"1 min c/lado", desc:"Descarga el psoas" },
    ],
  },
  natacion: {
    pre: [
      { id:"mfn01", nombre:"Rotaciones de hombro con banda", duracion:"2×15 c/dir", desc:"Activa el manguito rotador" },
      { id:"mfn02", nombre:"Rotación torácica en piso", duracion:"30s c/lado", desc:"Movilidad de columna esencial en natación" },
      { id:"mfn03", nombre:"Ankle circles y dorsiflexión activa", duracion:"1 min", desc:"Tobillo para el batido" },
      { id:"mfn04", nombre:"Neck rolls suaves", duracion:"1 min", desc:"Cuello para la respiración lateral" },
    ],
    post: [
      { id:"efn01", nombre:"Doorway chest stretch", duracion:"45s", desc:"Post crol y mariposa" },
      { id:"efn02", nombre:"Thread the needle", duracion:"30s c/lado", desc:"Rotación torácica y dorsal" },
      { id:"efn03", nombre:"Hip flexor stretch", duracion:"1 min c/lado", desc:"Descarga la cadera post patada" },
    ],
  },
  gym: {
    pre: [
      { id:"mfgy01", nombre:"World's greatest stretch", duracion:"5 reps c/lado", desc:"Calentamiento completo en un solo ejercicio" },
      { id:"mfgy02", nombre:"Movilidad de hombro con palo o banda", duracion:"2×10", desc:"Pasa el palo por detrás" },
      { id:"mfgy03", nombre:"Hip circle en apoyo", duracion:"10 c/lado", desc:"Libera la cadera para sentadillas y peso muerto" },
    ],
    post: [
      { id:"efgy01", nombre:"Child's pose", duracion:"1.5 min", desc:"Cierra el sistema nervioso" },
      { id:"efgy02", nombre:"Foam roller en zona trabajada", duracion:"2 min", desc:"Libera la tensión muscular acumulada" },
      { id:"efgy03", nombre:"Respiración diafragmática", duracion:"3 min", desc:"4 seg inhala, 4 mantén, 4 exhala" },
    ],
  },
};

// ── FUNCIÓN PARA DETECTAR TIPO DE DÍA ────────────────────────────────────────
export function detectarTipoDia(nombreDia) {
  const n = nombreDia.toLowerCase();
  if (n.includes("empuje") || n.includes("push") || n.includes("pecho") || n.includes("hombro") || n.includes("trícep") || n.includes("tricep")) return "empuje";
  if (n.includes("tracción") || n.includes("traccion") || n.includes("pull") || n.includes("espalda") || n.includes("bícep") || n.includes("bicep") || n.includes("tirón") || n.includes("tiron")) return "traccion";
  if (n.includes("pierna") || n.includes("cuád") || n.includes("cuad") || n.includes("leg") || n.includes("sentadilla")) return "piernas";
  if (n.includes("glúteo") || n.includes("gluteo") || n.includes("isquio") || n.includes("posterior") || n.includes("cadera")) return "gluteos";
  if (n.includes("cardio") || n.includes("aeróbic") || n.includes("aerobic")) return "cardio";
  return "fullbody";
}

// ── FUNCIÓN PARA OBTENER RUTINA COMPLETA DEL DÍA ─────────────────────────────
export function getRutinaCompleta(nombreDia, perfil) {
  const tipo = detectarTipoDia(nombreDia);

  // Detectar deporte si el objetivo es rendimiento deportivo
  const deporteDetectado = detectarDeporte(perfil?.objetivo, perfil?.lesion);

  const pre = deporteDetectado
    ? (MOVILIDAD_DEPORTE[deporteDetectado]?.pre || MOVILIDAD_PRE[tipo])
    : MOVILIDAD_PRE[tipo];

  const post_movilidad = deporteDetectado
    ? (MOVILIDAD_DEPORTE[deporteDetectado]?.post || MOVILIDAD_POST[tipo])
    : MOVILIDAD_POST[tipo];

  const core = CORE_POR_DIA[tipo];

  return { tipo, pre, core, post: post_movilidad };
}

function detectarDeporte(objetivo, lesion) {
  const txt = ((objetivo||"")+" "+(lesion||"")).toLowerCase();
  if (txt.includes("fútbol") || txt.includes("futbol") || txt.includes("soccer")) return "futbol";
  if (txt.includes("básquet") || txt.includes("basquet") || txt.includes("basketball")) return "basquet";
  if (txt.includes("atletis") || txt.includes("correr") || txt.includes("running") || txt.includes("maratón")) return "atletismo";
  if (txt.includes("natación") || txt.includes("natacion") || txt.includes("nadar")) return "natacion";
  return null;
}
