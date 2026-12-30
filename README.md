# Núcleo Cromático

> Exposición web interactiva sobre RGB, HSV y la lógica detrás del color digital.

Núcleo Cromático convierte la información de la graficación por computadora en una experiencia visual pensada para presentarse en clase. La página funciona como una exposición navegable: cada capítulo tiene una composición propia, una idea central y una demostración breve.

## Qué incluye

- Portada editorial con una imagen original sobre la transformación de RGB a HSV.
- Recorrido histórico en cinco momentos: CRT, Sketchpad, raster/framebuffer, GPU/3D y Canvas/WebGL.
- Explicación visual del píxel como coordenada de una memoria RGBA.
- Comparación entre RGB, CMY(K), HSV y HSL.
- Laboratorio en vivo con sliders RGB, conversión a HSV y muestreo de una escena costera.
- Conversión RGB → HSV en siete pasos revelables.
- Árbol de decisiones con las ramas R, G, B y el caso acromático.
- Síntesis final que conecta historia, modelo y algoritmo.
- Navegación por botones, hash, teclado y controles laterales.
- Diseño responsive y respeto por `prefers-reduced-motion`.

## Desarrollo local

```bash
pnpm install
pnpm dev
```

La aplicación se abre en el puerto que indique Vite, normalmente `http://localhost:3000`.

## Validación

```bash
pnpm check
pnpm build
```

## Controles de presentación

- `ArrowRight`, `PageDown` o `Space`: avanzar.
- `ArrowLeft` o `PageUp`: retroceder.
- `Home`: volver a la apertura.
- `End`: ir al cierre.
- `Enter` en Conversión: revelar el siguiente paso.
- Cada capítulo conserva un hash: `#portada`, `#pregunta`, `#evolucion`, `#pixel`, `#modelos`, `#laboratorio`, `#conversion`, `#algoritmo`, `#entrega` y `#cierre`.

## Estructura principal

```text
client/
├── public/media/              # Imágenes originales incluidas en el ZIP
├── index.html                 # Tipografías y metadatos
└── src/
    ├── components/
    │   └── HistoryTimeline.tsx
    ├── pages/
    │   └── Home.tsx            # Navegación y escenas de la exposición
    └── index.css               # Sistema visual completo
```

El sitio es una SPA estática hecha con React, TypeScript, Vite y Tailwind CSS. No necesita una base de datos para su modo de exposición.

## Licencia

MIT © 2026 Sinhue Buenrostro. Ver [LICENSE](LICENSE).
