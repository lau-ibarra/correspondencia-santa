import type { CartaRegistro } from './santa';

const globalForCartas = globalThis as unknown as {
  __cartasRecientes?: CartaRegistro[];
};

const MAX_CARTAS = 50;

function obtenerAlmacen(): CartaRegistro[] {
  if (!globalForCartas.__cartasRecientes) {
    globalForCartas.__cartasRecientes = [];
  }
  return globalForCartas.__cartasRecientes;
}

export function guardarCarta(registro: CartaRegistro): void {
  const almacen = obtenerAlmacen();
  almacen.unshift(registro);
  if (almacen.length > MAX_CARTAS) {
    almacen.length = MAX_CARTAS;
  }
}

export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...obtenerAlmacen()];
}
