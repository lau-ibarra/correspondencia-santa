# SPEC — La Correspondencia de Santa

## Objetivo
Ofrecer una aplicación web navideña cálida, responsiva y lista para producción en Google Cloud Run donde cualquier persona pueda escribir su carta para Santa Claus, enviarsela al Papá Noel y recibir de inmediato una postal de respuesta personalizada con la bandera del país correspondiente a su ciudad.

## Estilo visual
Debe contar con dos paneles, tener predominante colores navideños como rojo, verde, blanco. Los títulos deben estar en la fuente **Lora** y el resto en **Plus Jakarta Sans**.
La temática debe ser navideña con un toque latino, con renos en trajes de baño, pelotas de playa, tragos, surf y todo muy chill. Como referencia puedes usar las imágenes de la carpeta `images`.
La web debe ser responsiva, es decir, que se vea bien en dispositivos de escritorio y móviles.

## Estándares de Diseño Visual y UX
- **Jerarquía y espaciado:** Aplica una escala tipográfica clara, márgenes generosos y contraste de color accesible (mínimo ratio WCAG AA).
- **Responsividad:** Garantiza que la página se adapte sin desbordamientos horizontales en pantallas móviles (`360px`), tablets (`768px`) y escritorio (`1280px`).

## Disenño
- Evita el look clásico de las herramientas de Inteligencia Artificial
- Siempre que puedas sigue los estilos definidos en DESIGN.md


## Stack técnico
- **Framework**: Next.js (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Fuentes**: `Lora` (títulos y postales) y `Plus Jakarta Sans` (interfaz y formulario)
- **Contenedorización y despliegue**: Docker multi-etapa (`output: 'standalone'`) optimizado para Google Cloud Run (`0.0.0.0:8080`)

## Funcionalidades
### Formulario
- Tres campos obligatorios: **Tu nombre**, **Tu ciudad** y **Tu carta para Santa** (con límite de 500 caracteres y contador en tiempo real).
- Campo opcional de País que se debe completar en base a la ciudad.
- **Chips de sugerencias rápidas** para añadir ideas festivas a la carta con un clic.
- Botón **Enviar carta al Polo Norte** con validación en cliente y servidor, además de estado de carga animado (*"Los elfos están entregando tu carta..."*).

### Postal
- Muestra la respuesta de Santa en formato de postal navideña con sello de las vacaciones de Santa, nombre del destinatario, ciudad acompañada de la bandera emoji de su país, cuerpo de la respuesta, cita de la carta original y fecha.
- Las respuestas se generan en `src/lib/santa.ts` mediante `generarRespuesta({ nombre, ciudad, carta })` eligiendo entre plantillas cálidas en español que mencionan a los elfos, a Rodolfo o al trineo.

### Cartas recientes
- Pestaña **Cartas recientes** que consulta `GET /api/carta` y lista las cartas enviadas en la sesión del servidor.
- Cada elemento muestra el nombre, la bandera del país correspondiente a la ciudad, un extracto de la carta y la fecha. Al hacer clic en cualquiera, se abre su postal completa.

## Estructura de archivos
```text
.
├── Dockerfile
├── .dockerignore
├── .gcloudignore
├── .gitignore
├── next.config.ts
├── SPEC.md
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts    # Endpoints GET y POST /api/carta
    │   ├── globals.css
    │   ├── layout.tsx          # Fuentes y metadatos en español
    │   └── page.tsx            # Interfaz principal en dos paneles
    └── lib/
        ├── santa.ts            # Tipos, banderas por ciudad y generarRespuesta()
        └── store.ts            # Almacén en memoria del servidor
```

## Cómo correr en local
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Cómo desplegar en Cloud Run
Desde la raíz del proyecto, con Google Cloud CLI (`gcloud`) autenticado:
```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

## Decisiones tomadas
- **Respuestas prediseñadas por ahora**: `generarRespuesta({ nombre, ciudad, carta })` utiliza plantillas en español sin depender de APIs externas de IA, manteniendo una interfaz limpia para sustituirla fácilmente en el futuro.
- **Cartas guardadas en memoria**: `src/lib/store.ts` mantiene hasta 50 cartas recientes en `globalThis` dentro del proceso de Node.js, evitando configurar una base de datos en esta primera versión.
- **Resolución local de banderas**: `obtenerBanderaPorCiudad(ciudad)` mapea ciudades reconocidas a su bandera emoji con respaldo `🌍`, sin llamadas externas.

## Pendientes
- Conectar un modelo de IA (por ejemplo, Gemini) dentro de `generarRespuesta` para generar respuestas únicas basadas en el contenido específico de cada carta.
- Guardar las cartas de forma permanente en una base de datos (como Cloud Firestore o PostgreSQL) para que persistan entre reinicios o múltiples instancias de Cloud Run.
