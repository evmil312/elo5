# Elochos — Instrucciones de despliegue

Pequeñas instrucciones para construir y subir el sitio a la web.

Comandos útiles:

```bash
npm install
npm run build
npm run preview   # servir la carpeta dist localmente
npm run dev       # modo desarrollo
```

Despliegue estático (Netlify / Vercel / hosting estático):

- Build command: `npm run build`
- Publish directory: `dist`
- Si despliegas en una subruta (por ejemplo GitHub Pages), exporta con la variable de entorno `BASE_PATH`:

```bash
BASE_PATH=/mi-subruta npm run build
```

Netlify:
- Conecta el repositorio o sube la carpeta `dist`.
- Archivo de configuración incluido: `netlify.toml`.

Vercel:
- Conecta el repositorio, Vercel detecta automáticamente `vite`.
- Archivo de configuración incluido: `vercel.json`.

Notas:
- Si tu sitio usa SSR con TanStack Start/Nitro, revisa si necesitas configurar un target de servidor en la plataforma elegida. Estas instrucciones cubren el caso más común: desplegar la salida estática generada por `vite build`.
