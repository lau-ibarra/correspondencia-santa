'use client';

import { useEffect, useState } from 'react';
import { obtenerPaisYBandera, type CartaRegistro } from '@/lib/santa';

const MAX_CARACTERES = 500;

const SUGERENCIAS_RAPIDAS = [
  'Este año me porté muy bien y ayudé en casa.',
  'Deseo mucha salud y alegría para toda mi familia.',
  '¡Te esperamos en la playa con tragos frescos, surf y pelota!',
  'Dejaré algo fresco bajo la palmera para Papá Noel, los elfos y Rodolfo.',
];

type TabActiva = 'postal' | 'recientes';

function FondoPalmerasNavidenas() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Palmera decorada saliendo del costado izquierdo */}
      <svg
        viewBox="0 0 260 400"
        className="absolute left-0 bottom-0 h-80 w-auto opacity-20 sm:top-24 sm:bottom-auto sm:h-[420px] sm:opacity-25"
      >
        {/* Tronco saliendo desde el borde izquierdo (x=0) */}
        <path
          d="M-8 380 Q45 250 135 112"
          stroke="#92400E"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />
        {/* Hojas */}
        <path
          d="M135 112 Q78 82 40 124"
          stroke="#166534"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M135 112 Q88 48 56 68"
          stroke="#15803D"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M135 112 Q135 46 115 26"
          stroke="#166534"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M135 112 Q190 78 220 118"
          stroke="#166534"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M135 112 Q178 48 206 66"
          stroke="#15803D"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        {/* Guirnalda de luces */}
        <path
          d="M60 114 Q98 132 135 112 Q172 128 204 108"
          stroke="#1C1917"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="3 3"
        />
        {/* Esferas y luces navideñas */}
        <circle cx="64" cy="116" r="6" fill="#B91C1C" />
        <circle cx="90" cy="124" r="5" fill="#D97706" />
        <circle cx="116" cy="120" r="6" fill="#B91C1C" />
        <circle cx="158" cy="122" r="5.5" fill="#D97706" />
        <circle cx="184" cy="116" r="6" fill="#B91C1C" />
        <circle cx="72" cy="70" r="5" fill="#D97706" />
        <circle cx="194" cy="68" r="5" fill="#B91C1C" />
        {/* Estrella en la copa */}
        <polygon
          points="135,92 138,99 145,99 140,104 142,111 135,107 128,111 130,104 125,99 132,99"
          fill="#D97706"
        />
      </svg>

      {/* Palmera decorada saliendo del costado derecho */}
      <svg
        viewBox="0 0 260 400"
        className="absolute right-0 bottom-0 h-80 w-auto opacity-20 sm:top-32 sm:bottom-auto sm:h-[420px] sm:opacity-25"
      >
        {/* Tronco saliendo desde el borde derecho (x=260) */}
        <path
          d="M268 380 Q215 250 125 112"
          stroke="#92400E"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />
        {/* Hojas */}
        <path
          d="M125 112 Q70 78 40 118"
          stroke="#166534"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M125 112 Q82 48 54 66"
          stroke="#15803D"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M125 112 Q125 46 145 26"
          stroke="#166534"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M125 112 Q182 82 220 124"
          stroke="#166534"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M125 112 Q172 48 204 68"
          stroke="#15803D"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        {/* Guirnalda de luces */}
        <path
          d="M56 108 Q88 128 125 112 Q162 132 200 114"
          stroke="#1C1917"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="3 3"
        />
        {/* Esferas y luces navideñas */}
        <circle cx="76" cy="116" r="6" fill="#B91C1C" />
        <circle cx="102" cy="122" r="5" fill="#D97706" />
        <circle cx="144" cy="120" r="6" fill="#B91C1C" />
        <circle cx="170" cy="124" r="5" fill="#D97706" />
        <circle cx="196" cy="116" r="6" fill="#B91C1C" />
        <circle cx="66" cy="68" r="5" fill="#B91C1C" />
        <circle cx="188" cy="70" r="5" fill="#D97706" />
        {/* Estrella en la copa */}
        <polygon
          points="125,92 128,99 135,99 130,104 132,111 125,107 118,111 120,104 115,99 122,99"
          fill="#D97706"
        />
      </svg>
    </div>
  );
}

function PapaNoelEnReposera() {
  return (
    <svg
      viewBox="0 0 360 140"
      className="h-32 w-auto sm:h-36"
      role="img"
      aria-label="Papá Noel descansando en una reposera en la playa con un trago en la mano"
    >
      {/* Mar y arena al pie */}
      <path
        d="M10 114 Q95 104 180 112 T350 110 L350 130 L10 130 Z"
        fill="#BAE6FD"
      />
      <path
        d="M10 118 Q180 106 350 118 L350 136 L10 136 Z"
        fill="#FDE68A"
      />

      {/* Sombrilla playera roja y blanca */}
      <line
        x1="82"
        y1="118"
        x2="96"
        y2="28"
        stroke="#92400E"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M42 48 Q96 14 148 48 Z"
        fill="#B91C1C"
        stroke="#FFFDF9"
        strokeWidth="1.5"
      />
      <path d="M72 46 Q96 18 118 46 Z" fill="#FFFDF9" />

      {/* Reposera (estructura y lona verde/blanca) */}
      <line
        x1="128"
        y1="96"
        x2="122"
        y2="118"
        stroke="#78350F"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="234"
        y1="96"
        x2="242"
        y2="118"
        stroke="#78350F"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Respaldo y asiento de reposera */}
      <path
        d="M114 58 L156 96 L246 96"
        stroke="#166534"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M114 58 L156 96 L246 96"
        stroke="#FFFDF9"
        strokeWidth="4"
        strokeDasharray="10 10"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Papá Noel recostado en la reposera */}
      {/* Piernas y traje de baño rojo */}
      <rect x="160" y="80" width="28" height="14" rx="5" fill="#B91C1C" />
      <rect x="184" y="84" width="46" height="9" rx="4.5" fill="#FDBA74" />
      {/* Ojotas verdes */}
      <ellipse cx="232" cy="89" rx="5" ry="3" fill="#166534" />

      {/* Torso */}
      <ellipse cx="152" cy="76" rx="16" ry="13" fill="#FDBA74" />

      {/* Cabeza, gafas, barba blanca y gorro de Santa */}
      <circle cx="136" cy="54" r="11" fill="#FDBA74" />
      {/* Barba blanca frondosa y bigote */}
      <path
        d="M124 55 Q122 72 136 76 Q150 72 148 55 Q142 59 136 58 Q130 59 124 55 Z"
        fill="#FFFDF9"
        stroke="#D6CFC2"
        strokeWidth="1"
      />
      <path
        d="M129 56 Q133 59 136 56 Q139 59 143 56"
        stroke="#E5DEC9"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Gafas de sol */}
      <rect x="131" y="49" width="6" height="4" rx="1" fill="#1C1917" />
      <rect x="139" y="49" width="6" height="4" rx="1" fill="#1C1917" />
      {/* Gorro navideño */}
      <path d="M124 48 Q136 32 148 46 Z" fill="#B91C1C" />
      <rect x="123" y="45" width="25" height="4.5" rx="2.2" fill="#FFFDF9" />
      <circle cx="122" cy="40" r="3.5" fill="#FFFDF9" />

      {/* Brazo extendido sosteniendo el trago */}
      <path
        d="M158 72 Q174 74 186 64"
        stroke="#FDBA74"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Trago tropical en la mano */}
      <path
        d="M181 48 L197 48 L192 61 L186 61 Z"
        fill="#FCA5A5"
        stroke="#B91C1C"
        strokeWidth="1.5"
      />
      <line x1="189" y1="61" x2="189" y2="66" stroke="#1C1917" strokeWidth="1.5" />
      <line x1="184" y1="66" x2="194" y2="66" stroke="#1C1917" strokeWidth="1.5" />
      <line x1="192" y1="48" x2="199" y2="37" stroke="#166534" strokeWidth="1.5" />
      <path d="M193 38 Q201 32 206 40 Z" fill="#166534" />
    </svg>
  );
}

function IlustracionNavidadPlaya() {
  return (
    <svg
      viewBox="0 0 320 130"
      className="mx-auto mt-6 h-32 w-auto"
      role="img"
      aria-label="Ilustración navideña chill en la playa con reno en traje de baño, tabla de surf, pelota de playa, trago y palmera iluminada"
    >
      {/* Sol cálido */}
      <circle cx="42" cy="32" r="17" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />

      {/* Mar y arena */}
      <path d="M10 100 Q80 88 160 98 T310 96 L310 116 L10 116 Z" fill="#BAE6FD" />
      <path d="M10 105 Q160 92 310 104 L310 124 L10 124 Z" fill="#FDE68A" />

      {/* Tabla de surf clavada en la arena */}
      <g transform="rotate(-12 68 82)">
        <ellipse cx="68" cy="82" rx="9" ry="26" fill="#B91C1C" stroke="#FFFDF9" strokeWidth="1.5" />
        <line x1="68" y1="58" x2="68" y2="106" stroke="#FFFDF9" strokeWidth="2" />
      </g>

      {/* Palmera navideña con luces */}
      <path d="M148 106 Q142 70 154 40" stroke="#92400E" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M154 42 Q124 32 112 48" stroke="#166534" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M154 42 Q132 18 120 26" stroke="#15803D" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M154 42 Q184 32 196 48" stroke="#166534" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M154 42 Q176 18 188 26" stroke="#15803D" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="124" cy="44" r="3.5" fill="#B91C1C" />
      <circle cx="138" cy="34" r="3" fill="#D97706" />
      <circle cx="170" cy="34" r="3" fill="#B91C1C" />
      <circle cx="184" cy="44" r="3.5" fill="#D97706" />

      {/* Reno chill en traje de baño y gafas */}
      <g>
        {/* Astas */}
        <path d="M214 58 L210 46 M210 52 L205 49" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
        <path d="M224 58 L228 46 M228 52 L233 49" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
        {/* Cabeza y nariz roja */}
        <circle cx="219" cy="65" r="9" fill="#B45309" />
        <circle cx="219" cy="67" r="3" fill="#B91C1C" />
        {/* Gafas de sol */}
        <rect x="212" y="61" width="6" height="4" rx="1" fill="#1C1917" />
        <rect x="220" y="61" width="6" height="4" rx="1" fill="#1C1917" />
        {/* Cuerpo y traje de baño rojo/verde */}
        <rect x="212" y="74" width="14" height="14" rx="4" fill="#B45309" />
        <rect x="212" y="84" width="14" height="8" rx="2" fill="#B91C1C" />
        <line x1="212" y1="88" x2="226" y2="88" stroke="#166534" strokeWidth="2" />
        {/* Patas */}
        <line x1="215" y1="92" x2="215" y2="104" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="223" y1="92" x2="223" y2="104" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Pelota de playa */}
      <circle cx="106" cy="98" r="11" fill="#FFFDF9" stroke="#1C1917" strokeWidth="1.5" />
      <path d="M106 87 A11 11 0 0 1 117 98 L106 98 Z" fill="#B91C1C" />
      <path d="M95 98 A11 11 0 0 1 106 87 L106 98 Z" fill="#166534" />
      <path d="M106 98 L117 98 A11 11 0 0 1 106 109 Z" fill="#D97706" />

      {/* Trago tropical con sombrilla */}
      <path d="M254 88 L270 88 L265 101 L259 101 Z" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="1.5" />
      <line x1="262" y1="101" x2="262" y2="108" stroke="#1C1917" strokeWidth="1.5" />
      <line x1="256" y1="108" x2="268" y2="108" stroke="#1C1917" strokeWidth="1.5" />
      <line x1="265" y1="88" x2="272" y2="77" stroke="#166534" strokeWidth="1.5" />
      <path d="M266 78 Q274 72 280 80 Z" fill="#166534" />
    </svg>
  );
}

export default function HomePage() {
  const [nombre, setNombre] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [pais, setPais] = useState('');
  const [paisEditadoManualmente, setPaisEditadoManualmente] = useState(false);
  const [carta, setCarta] = useState('');

  const [tabActiva, setTabActiva] = useState<TabActiva>('postal');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [postalActual, setPostalActual] = useState<CartaRegistro | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaRegistro[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  async function cargarCartasRecientes() {
    try {
      const res = await fetch('/api/cartas', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaRegistro[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial
    } finally {
      setCargandoRecientes(false);
    }
  }

  useEffect(() => {
    void cargarCartasRecientes();
  }, []);

  function manejarCambioCiudad(valor: string) {
    setCiudad(valor);
    if (!paisEditadoManualmente) {
      const inferido = obtenerPaisYBandera(valor).pais;
      setPais(inferido);
    }
  }

  function manejarCambioPais(valor: string) {
    setPais(valor);
    setPaisEditadoManualmente(valor.trim().length > 0);
  }

  function aplicarSugerencia(texto: string) {
    setError(null);
    setCarta((prev) => {
      const base = prev.trim();
      if (!base) return texto;
      const combinado = `${base} ${texto}`;
      return combinado.slice(0, MAX_CARACTERES);
    });
  }

  async function manejarEnvio(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!nombre.trim() || !ciudad.trim() || !carta.trim()) {
      setError(
        'Por favor completa tu nombre, tu ciudad y tu carta para Santa.',
      );
      return;
    }

    if (carta.trim().length > MAX_CARACTERES) {
      setError(`Tu carta no puede superar los ${MAX_CARACTERES} caracteres.`);
      return;
    }

    setEnviando(true);
    setTabActiva('postal');

    try {
      const res = await fetch('/api/carta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: nombre.trim(),
          ciudad: ciudad.trim(),
          pais: pais.trim() || undefined,
          carta: carta.trim(),
        }),
      });

      const data = (await res.json()) as {
        carta?: CartaRegistro;
        error?: string;
      };

      if (!res.ok || !data.carta) {
        setError(
          data.error ?? 'Ocurrió un problema al enviar tu carta al Polo Norte.',
        );
        return;
      }

      setPostalActual(data.carta);
      setCartasRecientes((prev) => [data.carta!, ...prev]);
      setCarta('');
    } catch {
      setError(
        'No pudimos conectar con el taller de Santa. Intenta nuevamente.',
      );
    } finally {
      setEnviando(false);
    }
  }

  function formatearFecha(iso: string) {
    try {
      return new Intl.DateTimeFormat('es-ES', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8F4EC] text-[#1C1917]">
      <FondoPalmerasNavidenas />

      {/* Franja superior correo aéreo navideño */}
      <div
        className="relative z-10 h-2.5 w-full bg-[repeating-linear-gradient(135deg,#B91C1C_0,#B91C1C_14px,#FFFDF9_14px,#FFFDF9_24px,#166534_24px,#166534_38px,#FFFDF9_38px,#FFFDF9_48px)]"
        aria-hidden="true"
      />

      {/* Cabecera editorial */}
      <header className="relative z-10 mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-[#E5DEC9] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#E9EFE6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
              Correo Oficial de Papá Noel
            </span>
            <h1 className="mt-3 font-[family-name:var(--font-lora)] text-3xl font-bold tracking-tight text-[#B91C1C] sm:text-4xl">
              La Correspondencia de Santa
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Escribe tu carta para Papá Noel, envíala directo al taller de
              verano y recibe una postal chill desde la playa.
            </p>
          </div>

          <div className="shrink-0 self-start rounded-xl border border-[#E5DEC9] bg-[#FFFDF9] px-4 py-3 shadow-xs sm:self-auto">
            <p className="text-xs font-medium text-[#57534E]">
              Vacaciones de verano · Surf &amp; Trineo
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#166534]">
              Rodolfo y los elfos en la playa
            </p>
          </div>
        </div>
      </header>

      {/* Contenedor principal en dos paneles bien diferenciados */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-label="Formulario para escribir a Santa"
            className="rounded-2xl border border-[#E5DEC9] bg-[#FFFDF9] p-6 shadow-sm sm:p-7 lg:col-span-5"
          >
            <div className="mb-5">
              <h2 className="font-[family-name:var(--font-lora)] text-2xl font-bold text-[#1C1917]">
                Escribe tu carta
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                Completa tus datos para que Papá Noel sepa a dónde enviar su
                postal.
              </p>
            </div>

            <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-1.5 block text-sm font-semibold text-[#1C1917]"
                >
                  Tu nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Sofía"
                  maxLength={80}
                  required
                  className="w-full rounded-lg border border-[#D6CFC2] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#78716C] transition focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#166534]/20 sm:text-base"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ciudad"
                    className="mb-1.5 block text-sm font-semibold text-[#1C1917]"
                  >
                    Tu ciudad
                  </label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    value={ciudad}
                    onChange={(e) => manejarCambioCiudad(e.target.value)}
                    placeholder="Ej. Santiago, Madrid..."
                    maxLength={80}
                    required
                    className="w-full rounded-lg border border-[#D6CFC2] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#78716C] transition focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#166534]/20 sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pais"
                    className="mb-1.5 block text-sm font-semibold text-[#1C1917]"
                  >
                    País{' '}
                    <span className="font-normal text-[#57534E]">
                      (opcional)
                    </span>
                  </label>
                  <input
                    id="pais"
                    name="pais"
                    type="text"
                    value={pais}
                    onChange={(e) => manejarCambioPais(e.target.value)}
                    placeholder="Se completa según ciudad"
                    maxLength={80}
                    className="w-full rounded-lg border border-[#D6CFC2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#78716C] transition focus:border-[#166534] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#166534]/20 sm:text-base"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="carta"
                    className="block text-sm font-semibold text-[#1C1917]"
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    className={`text-xs font-semibold ${
                      carta.length > MAX_CARACTERES
                        ? 'text-[#DC2626]'
                        : 'text-[#57534E]'
                    }`}
                  >
                    {carta.length}/{MAX_CARACTERES}
                  </span>
                </div>
                <textarea
                  id="carta"
                  name="carta"
                  rows={5}
                  value={carta}
                  onChange={(e) => setCarta(e.target.value)}
                  placeholder="Querido Santa, este año quiero contarte..."
                  maxLength={MAX_CARACTERES}
                  required
                  className="w-full resize-y rounded-lg border border-[#D6CFC2] bg-[#FFFDF9] px-3.5 py-2.5 text-sm leading-relaxed text-[#1C1917] placeholder-[#78716C] transition focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#166534]/20 sm:text-base"
                />
              </div>

              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#57534E]">
                  Sugerencias rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                    <button
                      key={sugerencia}
                      type="button"
                      onClick={() => aplicarSugerencia(sugerencia)}
                      className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F2] px-3 py-1.5 text-left text-xs font-medium text-[#1C1917] transition hover:border-[#B91C1C] hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                    >
                      + {sugerencia}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-sm font-medium text-[#B91C1C]"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={enviando}
                className="w-full rounded-lg bg-[#166534] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
              >
                {enviando
                  ? 'Enviando al Polo Norte...'
                  : 'Enviar carta al Polo Norte'}
              </button>
            </form>
          </section>

          {/* Panel derecho: Buzón Postal Navideño */}
          <section
            aria-label="Buzón postal navideño"
            className="rounded-2xl border border-[#E5DEC9] bg-[#FFFDF9] p-6 shadow-sm sm:p-7 lg:col-span-7"
          >
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-lora)] text-2xl font-bold text-[#1C1917]">
                  Buzón Postal Navideño
                </h2>
                <p className="mt-1 text-sm text-[#57534E]">
                  Revisa la respuesta de Santa o explora las cartas recientes.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Vistas del buzón"
                className="inline-flex shrink-0 self-start rounded-xl bg-[#F3EFE6] p-1 sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === 'postal'}
                  onClick={() => setTabActiva('postal')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    tabActiva === 'postal'
                      ? 'bg-[#B91C1C] text-white shadow-xs'
                      : 'text-[#44403C] hover:text-[#1C1917]'
                  }`}
                >
                  Postal de Santa
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === 'recientes'}
                  onClick={() => setTabActiva('recientes')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    tabActiva === 'recientes'
                      ? 'bg-[#B91C1C] text-white shadow-xs'
                      : 'text-[#44403C] hover:text-[#1C1917]'
                  }`}
                >
                  Cartas recientes ({cartasRecientes.length})
                </button>
              </div>
            </div>

            {tabActiva === 'postal' ? (
              enviando ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D6CFC2] bg-[#FAF7F2] px-6 py-10 text-center">
                  <div className="mb-3 animate-bounce text-4xl" aria-hidden="true">
                    🛷
                  </div>
                  <p className="font-[family-name:var(--font-lora)] text-xl font-bold text-[#B91C1C]">
                    Los elfos están entregando tu carta...
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-[#57534E]">
                    El trineo despega desde la playa rumbo al Polo Norte con tu
                    mensaje.
                  </p>
                </div>
              ) : postalActual ? (
                <article className="relative overflow-hidden rounded-2xl border border-[#D6CFC2] bg-[#FFFDF9] p-6 shadow-xs sm:p-8">
                  <div
                    className="absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(135deg,#B91C1C_0,#B91C1C_14px,#FFFDF9_14px,#FFFDF9_24px,#166534_24px,#166534_38px,#FFFDF9_38px,#FFFDF9_48px)]"
                    aria-hidden="true"
                  />

                  <div className="mt-2 flex flex-wrap items-start justify-between gap-4 border-b border-[#E5DEC9] pb-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
                        Correo Oficial de Papá Noel
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-lora)] text-2xl font-bold text-[#B91C1C]">
                        Para {postalActual.nombre}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#57534E]">
                        {postalActual.bandera} {postalActual.ciudad}
                        {postalActual.pais ? `, ${postalActual.pais}` : ''}
                      </p>
                    </div>

                    {/* Sello de las vacaciones de Santa */}
                    <div className="flex flex-col items-center rounded-xl border-2 border-dashed border-[#B91C1C]/55 bg-[#FEF2F2] px-3.5 py-2 text-center">
                      <span className="text-base" aria-hidden="true">
                        🏄‍♂️ 🍹
                      </span>
                      <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B91C1C]">
                        Vacaciones de Santa
                      </span>
                      <span className="text-[10px] font-semibold text-[#166534]">
                        Polo Norte · Playa
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <p className="font-[family-name:var(--font-lora)] text-lg leading-relaxed text-[#1C1917]">
                      {postalActual.respuesta}
                    </p>

                    <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#166534]">
                        Tu carta original
                      </p>
                      <p className="mt-1 text-sm italic text-[#44403C]">
                        &ldquo;{postalActual.carta}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DEC9] pt-4 text-xs text-[#57534E] sm:text-sm">
                    <span className="font-semibold text-[#B91C1C]">
                      Con cariño, Papá Noel, Rodolfo y los elfos
                    </span>
                    <span>{formatearFecha(postalActual.fecha)}</span>
                  </div>
                </article>
              ) : (
                <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D6CFC2] bg-[#FAF7F2] px-6 py-8 text-center">
                  <span className="inline-block rounded-full bg-[#FCE7E7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                    Buzón esperando correspondencia
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-lora)] text-2xl font-bold text-[#1C1917]">
                    Tu postal de Santa aparecerá aquí
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
                    Escribe tu nombre, tu ciudad y tu mensaje en el formulario
                    de la izquierda. Cuando lo envíes, recibirás una postal
                    personalizada desde el taller.
                  </p>
                  <IlustracionNavidadPlaya />
                </div>
              )
            ) : cargandoRecientes ? (
              <div className="py-12 text-center text-sm text-[#57534E]">
                Cargando cartas recientes...
              </div>
            ) : cartasRecientes.length === 0 ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D6CFC2] bg-[#FAF7F2] px-6 py-10 text-center">
                <span className="inline-block rounded-full bg-[#E9EFE6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
                  Sin correspondencia aún
                </span>
                <p className="mt-4 font-[family-name:var(--font-lora)] text-xl font-bold text-[#1C1917]">
                  Aún no hay cartas en el buzón
                </p>
                <p className="mt-1.5 text-sm text-[#57534E]">
                  Sé la primera persona en escribirle a Santa hoy.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {cartasRecientes.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setPostalActual(item);
                        setTabActiva('postal');
                      }}
                      className="w-full rounded-xl border border-[#E5DEC9] bg-[#FFFDF9] p-4 text-left transition hover:border-[#B91C1C] hover:bg-[#FEF2F2]/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#1C1917]">
                            {item.nombre}
                          </span>
                          <span className="rounded-full bg-[#E9EFE6] px-2.5 py-0.5 text-xs font-semibold text-[#166534]">
                            {item.bandera} {item.ciudad}
                            {item.pais ? `, ${item.pais}` : ''}
                          </span>
                        </div>
                        <span className="text-xs text-[#57534E]">
                          {formatearFecha(item.fecha)}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-[#44403C]">
                        {item.carta}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>

      {/* Pie de página con Papá Noel en reposera */}
      <footer className="relative z-10 mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5DEC9] bg-[#FFFDF9]/90 px-6 py-5 shadow-xs sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
              Modo Vacaciones Activo
            </p>
            <p className="mt-1 font-[family-name:var(--font-lora)] text-lg font-bold text-[#B91C1C]">
              Papá Noel te responde desde su reposera
            </p>
            <p className="mt-0.5 text-sm text-[#57534E]">
              Trago en mano, brisa marina y el trineo listo para Nochebuena.
            </p>
          </div>
          <PapaNoelEnReposera />
        </div>
      </footer>
    </div>
  );
}
