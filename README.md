# 🎅🏖️ Correspondencia Santa (Edición Playa)

Aplicación web para enviar cartas a Santa Claus y recibir una respuesta personalizada generada con **Gemini** a través de **Vertex AI**.

## ✨ Sobre el proyecto

Este proyecto nació como una actividad propuesta por la iniciativa **12 días de Gemini** para construir la **correspondencia de Santa**.

En lugar del clásico taller nevado del Polo Norte, mi elección creativa fue un **Papá Noel playero**: un Santa Claus de vacaciones de verano que lee y responde las cartas directamente desde la playa, con un tono cálido, relajado, mágico y lleno de humor veraniego.

## 🛠️ Tecnologías

- **Framework:** [Next.js](https://nextjs.org) (App Router) + TypeScript
- **Estilos:** Tailwind CSS
- **IA:** [`@google/genai`](https://www.npmjs.com/package/@google/genai) conectado a Vertex AI (`gemini-3.7-flash`)
- **Contenedor:** Docker (listo para Cloud Run)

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
