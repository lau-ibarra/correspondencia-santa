export interface CartaInput {
  nombre: string;
  ciudad: string;
  pais?: string;
  carta: string;
}

export interface CartaRegistro {
  id: string;
  nombre: string;
  ciudad: string;
  pais?: string;
  bandera: string;
  carta: string;
  respuesta: string;
  fecha: string;
}

interface UbicacionInfo {
  pais: string;
  bandera: string;
}

const CIUDADES_A_UBICACION: Record<string, UbicacionInfo> = {
  // Argentina
  'buenos aires': { pais: 'Argentina', bandera: '🇦🇷' },
  cordoba: { pais: 'Argentina', bandera: '🇦🇷' },
  rosario: { pais: 'Argentina', bandera: '🇦🇷' },
  mendoza: { pais: 'Argentina', bandera: '🇦🇷' },
  'la plata': { pais: 'Argentina', bandera: '🇦🇷' },
  tucuman: { pais: 'Argentina', bandera: '🇦🇷' },
  bariloche: { pais: 'Argentina', bandera: '🇦🇷' },
  ushuaia: { pais: 'Argentina', bandera: '🇦🇷' },
  'mar del plata': { pais: 'Argentina', bandera: '🇦🇷' },
  argentina: { pais: 'Argentina', bandera: '🇦🇷' },
  // España
  madrid: { pais: 'España', bandera: '🇪🇸' },
  barcelona: { pais: 'España', bandera: '🇪🇸' },
  valencia: { pais: 'España', bandera: '🇪🇸' },
  sevilla: { pais: 'España', bandera: '🇪🇸' },
  bilbao: { pais: 'España', bandera: '🇪🇸' },
  malaga: { pais: 'España', bandera: '🇪🇸' },
  zaragoza: { pais: 'España', bandera: '🇪🇸' },
  granada: { pais: 'España', bandera: '🇪🇸' },
  espana: { pais: 'España', bandera: '🇪🇸' },
  // México
  'ciudad de mexico': { pais: 'México', bandera: '🇲🇽' },
  cdmx: { pais: 'México', bandera: '🇲🇽' },
  guadalajara: { pais: 'México', bandera: '🇲🇽' },
  monterrey: { pais: 'México', bandera: '🇲🇽' },
  puebla: { pais: 'México', bandera: '🇲🇽' },
  cancun: { pais: 'México', bandera: '🇲🇽' },
  merida: { pais: 'México', bandera: '🇲🇽' },
  tijuana: { pais: 'México', bandera: '🇲🇽' },
  mexico: { pais: 'México', bandera: '🇲🇽' },
  // Colombia
  bogota: { pais: 'Colombia', bandera: '🇨🇴' },
  medellin: { pais: 'Colombia', bandera: '🇨🇴' },
  cali: { pais: 'Colombia', bandera: '🇨🇴' },
  barranquilla: { pais: 'Colombia', bandera: '🇨🇴' },
  cartagena: { pais: 'Colombia', bandera: '🇨🇴' },
  colombia: { pais: 'Colombia', bandera: '🇨🇴' },
  // Chile
  santiago: { pais: 'Chile', bandera: '🇨🇱' },
  valparaiso: { pais: 'Chile', bandera: '🇨🇱' },
  concepcion: { pais: 'Chile', bandera: '🇨🇱' },
  'vina del mar': { pais: 'Chile', bandera: '🇨🇱' },
  chile: { pais: 'Chile', bandera: '🇨🇱' },
  // Perú
  lima: { pais: 'Perú', bandera: '🇵🇪' },
  cusco: { pais: 'Perú', bandera: '🇵🇪' },
  arequipa: { pais: 'Perú', bandera: '🇵🇪' },
  trujillo: { pais: 'Perú', bandera: '🇵🇪' },
  peru: { pais: 'Perú', bandera: '🇵🇪' },
  // Uruguay
  montevideo: { pais: 'Uruguay', bandera: '🇺🇾' },
  'punta del este': { pais: 'Uruguay', bandera: '🇺🇾' },
  uruguay: { pais: 'Uruguay', bandera: '🇺🇾' },
  // Ecuador
  quito: { pais: 'Ecuador', bandera: '🇪🇨' },
  guayaquil: { pais: 'Ecuador', bandera: '🇪🇨' },
  cuenca: { pais: 'Ecuador', bandera: '🇪🇨' },
  ecuador: { pais: 'Ecuador', bandera: '🇪🇨' },
  // Venezuela
  caracas: { pais: 'Venezuela', bandera: '🇻🇪' },
  maracaibo: { pais: 'Venezuela', bandera: '🇻🇪' },
  venezuela: { pais: 'Venezuela', bandera: '🇻🇪' },
  // Bolivia
  'la paz': { pais: 'Bolivia', bandera: '🇧🇴' },
  'santa cruz': { pais: 'Bolivia', bandera: '🇧🇴' },
  cochabamba: { pais: 'Bolivia', bandera: '🇧🇴' },
  bolivia: { pais: 'Bolivia', bandera: '🇧🇴' },
  // Paraguay
  asuncion: { pais: 'Paraguay', bandera: '🇵🇾' },
  paraguay: { pais: 'Paraguay', bandera: '🇵🇾' },
  // Centroamérica y Caribe
  'san jose': { pais: 'Costa Rica', bandera: '🇨🇷' },
  'costa rica': { pais: 'Costa Rica', bandera: '🇨🇷' },
  panama: { pais: 'Panamá', bandera: '🇵🇦' },
  'la habana': { pais: 'Cuba', bandera: '🇨🇺' },
  cuba: { pais: 'Cuba', bandera: '🇨🇺' },
  'santo domingo': { pais: 'República Dominicana', bandera: '🇩🇴' },
  'republica dominicana': { pais: 'República Dominicana', bandera: '🇩🇴' },
  'san juan': { pais: 'Puerto Rico', bandera: '🇵🇷' },
  'puerto rico': { pais: 'Puerto Rico', bandera: '🇵🇷' },
  guatemala: { pais: 'Guatemala', bandera: '🇬🇹' },
  tegucigalpa: { pais: 'Honduras', bandera: '🇭🇳' },
  honduras: { pais: 'Honduras', bandera: '🇭🇳' },
  'san salvador': { pais: 'El Salvador', bandera: '🇸🇻' },
  'el salvador': { pais: 'El Salvador', bandera: '🇸🇻' },
  managua: { pais: 'Nicaragua', bandera: '🇳🇮' },
  nicaragua: { pais: 'Nicaragua', bandera: '🇳🇮' },
  // Estados Unidos y Canadá
  'nueva york': { pais: 'Estados Unidos', bandera: '🇺🇸' },
  'new york': { pais: 'Estados Unidos', bandera: '🇺🇸' },
  miami: { pais: 'Estados Unidos', bandera: '🇺🇸' },
  'los angeles': { pais: 'Estados Unidos', bandera: '🇺🇸' },
  chicago: { pais: 'Estados Unidos', bandera: '🇺🇸' },
  houston: { pais: 'Estados Unidos', bandera: '🇺🇸' },
  'san francisco': { pais: 'Estados Unidos', bandera: '🇺🇸' },
  'estados unidos': { pais: 'Estados Unidos', bandera: '🇺🇸' },
  toronto: { pais: 'Canadá', bandera: '🇨🇦' },
  montreal: { pais: 'Canadá', bandera: '🇨🇦' },
  vancouver: { pais: 'Canadá', bandera: '🇨🇦' },
  canada: { pais: 'Canadá', bandera: '🇨🇦' },
  // Europa y resto del mundo
  londres: { pais: 'Reino Unido', bandera: '🇬🇧' },
  london: { pais: 'Reino Unido', bandera: '🇬🇧' },
  'reino unido': { pais: 'Reino Unido', bandera: '🇬🇧' },
  paris: { pais: 'Francia', bandera: '🇫🇷' },
  francia: { pais: 'Francia', bandera: '🇫🇷' },
  roma: { pais: 'Italia', bandera: '🇮🇹' },
  milan: { pais: 'Italia', bandera: '🇮🇹' },
  italia: { pais: 'Italia', bandera: '🇮🇹' },
  berlin: { pais: 'Alemania', bandera: '🇩🇪' },
  munich: { pais: 'Alemania', bandera: '🇩🇪' },
  alemania: { pais: 'Alemania', bandera: '🇩🇪' },
  lisboa: { pais: 'Portugal', bandera: '🇵🇹' },
  porto: { pais: 'Portugal', bandera: '🇵🇹' },
  portugal: { pais: 'Portugal', bandera: '🇵🇹' },
  amsterdam: { pais: 'Países Bajos', bandera: '🇳🇱' },
  tokio: { pais: 'Japón', bandera: '🇯🇵' },
  tokyo: { pais: 'Japón', bandera: '🇯🇵' },
  japon: { pais: 'Japón', bandera: '🇯🇵' },
  sidney: { pais: 'Australia', bandera: '🇦🇺' },
  sydney: { pais: 'Australia', bandera: '🇦🇺' },
  australia: { pais: 'Australia', bandera: '🇦🇺' },
  'sao paulo': { pais: 'Brasil', bandera: '🇧🇷' },
  'rio de janeiro': { pais: 'Brasil', bandera: '🇧🇷' },
  brasil: { pais: 'Brasil', bandera: '🇧🇷' },
};

function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function buscarUbicacion(texto: string): UbicacionInfo | null {
  const normalizada = normalizarTexto(texto);
  if (!normalizada) return null;

  if (CIUDADES_A_UBICACION[normalizada]) {
    return CIUDADES_A_UBICACION[normalizada];
  }

  for (const [clave, info] of Object.entries(CIUDADES_A_UBICACION)) {
    if (normalizada.includes(clave)) {
      return info;
    }
  }

  return null;
}

/**
 * Resuelve el país y la bandera emoji a partir de la ciudad y un país opcional.
 */
export function obtenerPaisYBandera(
  ciudad: string,
  paisOpcional?: string,
): UbicacionInfo {
  const porCiudad = buscarUbicacion(ciudad);
  const porPais = paisOpcional ? buscarUbicacion(paisOpcional) : null;

  return {
    pais: paisOpcional?.trim() || porCiudad?.pais || '',
    bandera: porPais?.bandera || porCiudad?.bandera || '🌍',
  };
}

/**
 * Devuelve la bandera emoji del país correspondiente a la ciudad indicada,
 * o 🌍 si no se reconoce.
 */
export function obtenerBanderaPorCiudad(
  ciudad: string,
  paisOpcional?: string,
): string {
  return obtenerPaisYBandera(ciudad, paisOpcional).bandera;
}

/**
 * Genera una respuesta cálida y festiva de Santa Claus (Papá Noel).
 * Diseñada para poder reemplazarse fácilmente en el futuro por una llamada a un modelo de IA.
 */
export function generarRespuesta({ nombre, ciudad, pais }: CartaInput): string {
  const { bandera } = obtenerPaisYBandera(ciudad, pais);

  const plantillas = [
    `¡Jo, jo, jo! Querido/a ${nombre}, muchas gracias por tu carta desde ${ciudad} ${bandera}. ¡Incluso aquí en el Polo Norte estamos de vacaciones de verano con un toque bien chill! Los elfos la leyeron junto al mar tomando unos tragos frescos, mientras Rodolfo en traje de baño practica surf y juega con la pelota de playa antes de enganchar el trineo para Nochebuena.`,
    `¡Feliz Navidad, ${nombre}! Qué alegría recibir noticias tuyas desde ${ciudad} ${bandera}. Papá Noel y todo el equipo te agradecen de corazón por escribir. Aquí en nuestras vacaciones de verano en la playa, los elfos preparan el trineo sobre la arena mientras los renos disfrutan el sol y las olas. ¡Nos vemos muy pronto bajo las estrellas!`,
    `¡Jo, jo, jo! Hola ${nombre}, tu carta llegó volando hasta nuestra costa del Polo Norte desde ${ciudad} ${bandera}. Gracias por compartir tus deseos conmigo. Aunque estamos de vacaciones de verano —entre tablas de surf, pelotas de playa y tragos bien fríos—, Rodolfo y los elfos ya tienen listo el trineo para cruzar el cielo. ¡Que la magia ilumine tu casa!`,
    `Querido/a ${nombre} en ${ciudad} ${bandera}, ¡qué emoción leer tu carta! Agradezco muchísimo tus palabras llenas de buena vibra navideña. Incluso en el Polo Norte nos tomamos unas vacaciones de verano bien relajadas: los renos en traje de baño descansan bajo las palmeras y los elfos afinan el trineo para la gran noche. ¡Pasa unas fiestas increíbles!`,
  ];

  const indice = Math.floor(Math.random() * plantillas.length);
  return plantillas[indice];
}
