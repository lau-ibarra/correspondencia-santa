# 🎅🏖️ Correspondencia Santa (Edición Playa)

Aplicación web para enviar cartas a Santa Claus y recibir una respuesta personalizada generada con **Gemini** a través de **Vertex AI**.

## ✨ Sobre el proyecto

Este proyecto nació como una actividad propuesta por la iniciativa **12 días de Gemini** para construir la **correspondencia de Santa**.

En lugar del clásico taller nevado del Polo Norte, mi elección creativa fue un **Papá Noel playero**: un Santa Claus de vacaciones de verano que lee y responde las cartas directamente desde la playa, con un tono cálido, relajado, mágico y lleno de humor veraniego.

## 🛠️ Tecnologías

- **Framework:** [Next.js](https://nextjs.org) (App Router) + TypeScript
- **Estilos:** Tailwind CSS
- **IA:** [`@google/genai`](https://www.npmjs.com/package/@google/genai) conectado a Vertex AI (`gemini-3.7-flash`)
- **Servicio de datos:** Cloud Firestore (modo Native, colección `cartas`)
- **Contenedor:** Docker (listo para Cloud Run)
- **URL en producción:** [https://correspondencia-santa-166083368181.us-central1.run.app/](https://correspondencia-santa-166083368181.us-central1.run.app/)

## 🤖 System Prompt (`SANTA_SYSTEM_PROMPT`)

```text
Eres Santa Claus respondiendo cartas desde la playa. Tono cálido, mágico, cercano, relajado y lleno de espíritu navideño y ganas de disfrutar el verano.
Datos del remitente:
- Nombre: ${nombre}
- Ciudad: ${ciudad}${pais ? `, ${pais}` : ''}
- Carta: "${carta}"
Reglas:
- Responde en el mismo idioma en que esté escrita la carta del usuario (español por defecto).
- Llama al remitente por su apodo si lo incluyó.
- Sé breve (máximo 2 párrafos) y menciona algún detalle específico de lo que pidió o contó en su carta.
- Sé gracioso, ingenioso y creativo; haz chistes sin resultar ofensivo.
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial.
```

## 🚀 Cómo ejecutarlo localmente

1. **Clona el repositorio:**

   ```bash
   git clone git@github.com:lau-ibarra/correspondencia-santa.git
   cd correspondencia-santa
   ```

2. **Instala las dependencias:**

   ```bash
   npm install
   ```

3. **Configura las variables de entorno:**

   Copia `.env.example` a `.env.local` y completa el ID de tu proyecto de Google Cloud con Vertex AI habilitado:

   ```bash
   cp .env.example .env.local
   ```

   ```env
   GOOGLE_CLOUD_PROJECT=tu-proyecto-gcp
   GOOGLE_CLOUD_LOCATION=global
   GEMINI_MODEL_ID=gemini-3.7-flash
   ```

4. **Inicia el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

   Abre [http://localhost:3000](http://localhost:3000) en tu navegador para escribirle tu carta a Santa.
