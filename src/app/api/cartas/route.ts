import { NextResponse } from 'next/server';
import { Timestamp } from '@google-cloud/firestore';
import { getFirestore } from '@/lib/firestore';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const db = getFirestore();
    const snapshot = await db
      .collection('cartas')
      .orderBy('createdAt', 'desc')
      .limit(20)
      .get();

    const cartas = snapshot.docs.map((doc) => {
      const data = doc.data();
      const createdAt =
        data.createdAt instanceof Timestamp
          ? data.createdAt.toDate().toISOString()
          : typeof data.createdAt === 'string'
            ? data.createdAt
            : null;

      return {
        id: doc.id,
        nombre: typeof data.nombre === 'string' ? data.nombre : '',
        ciudad: typeof data.ciudad === 'string' ? data.ciudad : '',
        respuesta: typeof data.respuesta === 'string' ? data.respuesta : '',
        createdAt,
      };
    });

    return NextResponse.json({ cartas }, { status: 200 });
  } catch (err) {
    console.error('Error al obtener cartas recientes de Firestore:', err);
    return NextResponse.json(
      { error: 'No se pudieron obtener las cartas recientes.' },
      { status: 500 },
    );
  }
}
