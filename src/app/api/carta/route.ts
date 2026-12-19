import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { FieldValue } from '@google-cloud/firestore';
import {
  obtenerPaisYBandera,
  type CartaRegistro,
} from '@/lib/santa';
import { getFirestore } from '@/lib/firestore';
import { guardarCarta, obtenerCartasRecientes } from '@/lib/store';

const MODEL_ID = process.env.GEMINI_MODEL_ID || 'gemini-3.7-flash';
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT;
const LOCATION = process.env.GOOGLE_CLOUD_LOCATION || 'global';
const MAX_CARACTERES_CARTA = 500;
function crearSantaSystemPrompt({
  nombre,
  ciudad,
  pais,
  carta,
}: {
  nombre: string;
  ciudad: string;
  pais?: string;
  carta: string;
}) {
  return `Eres Santa Claus respondiendo cartas desde la playa. Tono cálido, mágico, cercano, relajado y lleno de espíritu navideño y ganas de disfrutar el verano.
Datos del remitente:
- Nombre: ${nombre}
- Ciudad: ${ciudad}${pais ? `, ${pais}` : ''}
- Carta: "${carta}"
Reglas:
- Responde en el mismo idioma en que esté escrita la carta del usuario (español por defecto).
- Llama al remitente por su apodo si lo incluyó.
- Sé breve (máximo 2 párrafos) y menciona algún detalle específico de lo que pidió o contó en su carta.
- Sé gracioso, ingenioso y creativo; haz chistes sin resultar ofensivo.
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial.`;
}


export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json({ cartas }, { status: 200 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'El cuerpo de la solicitud no es un JSON válido.' },
      { status: 400 },
    );
  }

  const { nombre, ciudad, pais, carta } = (body ?? {}) as Record<
    string,
    unknown
  >;

  const nombreLimpio = typeof nombre === 'string' ? nombre.trim() : '';
  const ciudadLimpia = typeof ciudad === 'string' ? ciudad.trim() : '';
  const paisLimpio = typeof pais === 'string' ? pais.trim() : '';
  const cartaLimpia = typeof carta === 'string' ? carta.trim() : '';

  if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
    return NextResponse.json(
      {
        error:
          'Por favor completa tu nombre, tu ciudad y tu carta para Santa.',
      },
      { status: 400 },
    );
  }

  if (cartaLimpia.length > MAX_CARACTERES_CARTA) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARACTERES_CARTA} caracteres.`,
      },
      { status: 400 },
    );
  }

  const ubicacion = obtenerPaisYBandera(ciudadLimpia, paisLimpio);

  if (!PROJECT_ID) {
    console.error('Falta la variable de entorno GOOGLE_CLOUD_PROJECT.');
    return NextResponse.json(
      { error: 'Configuración del servidor incompleta.' },
      { status: 500 },
    );
  }

  let respuesta = '';
  try {
    const ai = new GoogleGenAI({
      vertexai: true,
      project: PROJECT_ID,
      location: LOCATION,
    });

    const response = await ai.models.generateContent({
      model: MODEL_ID,
      config: {
        systemInstruction: crearSantaSystemPrompt({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          pais: ubicacion.pais,
          carta: cartaLimpia,
        }),
      },
      contents: `Nombre: ${nombreLimpio}\nCiudad: ${ciudadLimpia}${ubicacion.pais ? `, ${ubicacion.pais}` : ''}\nCarta: "${cartaLimpia}"`,
    });

    respuesta = response.text?.trim() ?? '';
    if (!respuesta) {
      return NextResponse.json(
        { error: 'Santa Claus no pudo redactar una respuesta en este momento.' },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error('Error al generar respuesta con Vertex AI:', err);
    return NextResponse.json(
      { error: 'No se pudo conectar con el taller de Santa (Vertex AI).' },
      { status: 502 },
    );
  }

  const registro: CartaRegistro = {
    id: crypto.randomUUID(),
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    pais: ubicacion.pais || undefined,
    bandera: ubicacion.bandera,
    carta: cartaLimpia,
    respuesta,
    fecha: new Date().toISOString(),
  };

  guardarCarta(registro);

  try {
    const db = getFirestore();
    await db.collection('cartas').add({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      pais: ubicacion.pais || null,
      carta: cartaLimpia,
      respuesta,
      createdAt: FieldValue.serverTimestamp(),
    });
  } catch (err) {
    console.error('Error al guardar la carta en Firestore:', err);
  }

  return NextResponse.json(
    {
      carta: registro,
      respuesta,
    },
    { status: 201 },
  );
}
