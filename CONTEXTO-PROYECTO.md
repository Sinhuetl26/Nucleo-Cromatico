# Contexto del proyecto: Núcleo Cromático

## 1. Resumen ejecutivo

**Núcleo Cromático** es una página web-presentación sobre color digital. Su propósito es explicar, de forma visual y proyectable, cómo una señal RGB puede interpretarse mediante el modelo HSV y convertirse en lógica algorítmica.

La experiencia no debe tratarse como una plataforma educativa, una actividad, un curso ni una misión. Tampoco debe incluir identidad de academia. Es una exposición web autónoma con navegación por diapositivas, imágenes históricas, diagramas y algunas demostraciones visuales.

La aplicación está construida con React, TypeScript, Vite y Tailwind CSS. Está preparada para desplegarse como sitio estático en Vercel.

> **Regla de producto más importante:** no reintroducir “academia.emcode”, “Academia EmCode”, “Misión 1”, “etapas”, “rúbrica”, “entrega”, “Juez Oculto”, “horas de aprendizaje” ni lenguaje de actividad o evaluación.

## 2. Estado actual

La versión actual contiene diez pantallas de presentación. Se muestra una pantalla a la vez y se puede avanzar con los botones laterales, el menú superior, las flechas del teclado o la barra espaciadora.

La diapositiva histórica es una exposición editorial estática. Presenta cinco periodos con imágenes pertinentes, fechas, títulos, contexto y referencias breves. No debe convertirse en un ejercicio, cuestionario o interacción obligatoria.

La aplicación fue validada con:

```bash
pnpm check
pnpm build
```

Ambos comandos terminan correctamente. El build genera los archivos de producción para Vite y mantiene la configuración existente del proyecto.

## 3. Identidad y tono

El nombre visible del producto es **Núcleo Cromático**.

El subtítulo visual actual es:

> RGB · HSV · Algoritmos

La portada utiliza el mensaje:

> Una mirada visual al paso de RGB a HSV: señales, percepción y decisiones algorítmicas.

El tono debe ser editorial, visual y explicativo. La interfaz puede tener navegación de presentación, pero el contenido debe sentirse como una exposición digital, no como una actividad que el visitante debe resolver.

La estética actual es una exposición editorial de alto contraste, pensada para proyectarse en clase sin parecer la interfaz del curso de origen. Combina:

- Fondo papel cálido con una tinta azul noche muy profunda para los paneles de información.
- Acentos coral, cian, azul eléctrico, amarillo y violeta para separar emisión, percepción y código.
- Titulares con Fraunces, texto de interfaz con Manrope y fórmulas con DM Mono.
- Tarjetas oscuras, composiciones asimétricas, diagramas de flujo, círculos orbitales y sombras desplazadas.
- Imágenes editoriales originales para la portada, el laboratorio y los cinco momentos históricos.
- Animaciones cortas y discretas, siempre compatibles con `prefers-reduced-motion`.

## 4. Estructura narrativa de la web

La presentación tiene diez pantallas. La navegación es secuencial, pero cada pantalla también tiene un identificador hash.

| Número | Hash | Tema visible |
|---:|---|---|
| 01 | `#portada` | Núcleo Cromático |
| 02 | `#pregunta` | De la emisión de luz a la percepción |
| 03 | `#evolucion` | Evolución de la imagen digital |
| 04 | `#pixel` | El píxel y sus cuatro bytes |
| 05 | `#modelos` | RGB, CMY, HSV y HSL |
| 06 | `#laboratorio` | Lectura visual de un color RGB |
| 07 | `#conversion` | Conversión RGB → HSV en siete pasos |
| 08 | `#algoritmo` | Árbol de decisiones del algoritmo |
| 09 | `#entrega` | Síntesis: un modelo que se puede explicar |
| 10 | `#cierre` | El tono no es una línea: es un círculo |

El nombre técnico interno `entrega` se conserva como identificador de navegación para evitar romper enlaces existentes, pero su contenido ya no habla de entregables, Vercel, GitHub ni evaluación. Su título visible es **Síntesis**.

## 5. Diapositiva histórica 03

La pantalla `#evolucion` se implementa en:

```text
client/src/components/HistoryTimeline.tsx
```

Es una composición estática de cinco tarjetas editoriales. Cada tarjeta contiene una imagen, fecha, título, descripción y referencia breve.

Los cinco hechos son:

1. **1950s — Sistemas primitivos:** representación de señales en tubos de rayos catódicos y equipos experimentales.
2. **1963 — Sketchpad:** interacción directa con un lápiz óptico asociada a Ivan Sutherland.
3. **70s–80s — Raster y framebuffer:** organización de la memoria para representar píxeles de pantalla.
4. **90s–00s — GPU y 3D:** aceleración de modelos, memoria y visualización mediante hardware gráfico.
5. **2011+ — Canvas y WebGL:** el navegador como lienzo programable.

La diapositiva debe conservar una altura estable para no provocar solapamientos al proyectarse en una ventana de aproximadamente 1280 × 800 píxeles. En móvil, las tarjetas se convierten en una fila horizontal desplazable.

## 6. Recursos visuales históricos

Las imágenes de la versión entregable se sirven desde `client/public/media` para que el ZIP sea portable y no dependa de rutas externas durante la exposición.

| Recurso | Uso |
|---|---|
| `/media/hero-cromatico.jpg` | Portada: señal RGB que se vuelve espectro |
| `/media/coast-lab.jpg` | Laboratorio: escena costera para muestreo cromático |
| `/media/crt-history.jpg` | Sistemas CRT |
| `/media/sketchpad-history.jpg` | Sketchpad |
| `/media/framebuffer-history.jpg` | Raster y framebuffer |
| `/media/gpu-history.jpg` | GPU y 3D |
| `/media/webgl-history.jpg` | Canvas y WebGL |

Si se sustituyen estas imágenes, deben conservarse dentro de `client/public/media` y referenciarse con rutas absolutas `/media/...`.

## 7. Archivos principales

```text
/home/ubuntu/mision-1-nucleo-cromatico/
├── client/
│   ├── index.html
│   └── src/
│       ├── App.tsx
│       ├── index.css
│       ├── pages/
│       │   └── Home.tsx
│       ├── components/
│       │   ├── HistoryTimeline.tsx
│       │   ├── ColorLab.tsx
│       │   ├── HsvStepper.tsx
│       │   ├── DecisionTree.tsx
│       │   ├── PixelAnatomy.tsx
│       │   └── ...
│       ├── data/
│       │   └── missionContent.ts
│       └── lib/
│           ├── color.ts
│           └── color.test.ts
├── vercel.json
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
├── README.md
└── CONTEXTO-PROYECTO.md
```

### Archivo de entrada de la experiencia

`client/src/pages/Home.tsx` controla la navegación, el estado de la pantalla actual, la interacción del laboratorio RGB y la revelación progresiva de los pasos de conversión.

### Sistema visual

`client/src/index.css` contiene los tokens del template original y los estilos específicos de la experiencia de presentación. Los estilos específicos comienzan en el bloque comentado:

```css
/* Presentation mode: una diapositiva visible a la vez, optimizada para proyección */
```

La historia visual tiene un bloque adicional que comienza en:

```css
/* Línea histórica visual: tarjetas con imagen, altura controlada y sin solapamientos */
```

### Título HTML

El título de `client/index.html` debe permanecer independiente de cualquier academia o curso:

```html
<title>Núcleo Cromático · RGB, HSV y algoritmos de color</title>
```

## 8. Comportamiento de navegación

La función `goTo` en `Home.tsx` actualiza el índice de la pantalla y el hash de la URL. Los atajos existentes son:

- `ArrowRight`, `PageDown` o `Space`: avanzar.
- `ArrowLeft` o `PageUp`: retroceder.
- `Home`: ir a la portada.
- `End`: ir al cierre.
- `Enter` en `#conversion`: revelar el siguiente paso.

No convertir la navegación general en un sistema de evaluación. Los controles solo sirven para recorrer la exposición y mostrar visualizaciones.

## 9. Componentes interactivos permitidos

Aunque la experiencia no debe presentarse como una actividad, algunas demostraciones visuales son parte del contenido:

- **Laboratorio RGB:** sliders para cambiar los canales R, G y B y ver tono, saturación y valor.
- **Conversión RGB → HSV:** botón o tecla Enter para revelar los siete pasos de un ejemplo.
- **Navegación de presentación:** flechas, menú superior y teclado.

Estas interacciones deben sentirse como demostraciones dentro de una exposición. No deben usar lenguaje de examen, puntuación, respuestas correctas o cumplimiento de tareas.

## 10. Fórmulas y contenido técnico

El laboratorio utiliza un ejemplo inicial aproximado:

```text
RGB(64, 128, 192) → HSV(210°, 67%, 75%)
```

La conversión se presenta con estos pasos:

1. Normalización de RGB.
2. Identificación del máximo y el mínimo.
3. Cálculo de delta.
4. Cálculo del valor.
5. Cálculo de la saturación.
6. Cálculo del tono.
7. Resultado final.

La diapositiva del píxel muestra el índice lineal para una imagen de ancho 4 y coordenadas `(x=2, y=1)`:

```text
index = (y × ancho + x) × 4
index = (1 × 4 + 2) × 4 = 24
```

El píxel ocupa las posiciones RGBA 24, 25, 26 y 27.

## 11. Reglas para futuras modificaciones

Antes de editar, comprobar que el cambio mantiene estas condiciones:

1. La web sigue siendo una presentación visual autónoma.
2. No aparece ninguna referencia a academia, curso, misión, etapa o evaluación.
3. La historia permanece explicativa y estática.
4. Las imágenes no se guardan dentro de `client/public` ni dentro de `client/src/assets`.
5. Los recursos visuales grandes se cargan desde `/manus-storage/...`.
6. La interfaz continúa funcionando con teclado y en móvil.
7. Las animaciones respetan `prefers-reduced-motion`.
8. No se toca la carpeta `server/` para cambios puramente visuales.
9. Los cambios se validan con `pnpm check` y `pnpm build`.
10. No se crea una presentación externa ni un archivo PPTX. El producto es la página web navegable.

## 12. Comandos de desarrollo y despliegue

Desde la raíz del proyecto:

```bash
pnpm install
pnpm dev
pnpm check
pnpm build
pnpm preview
```

Para Vercel, el proyecto utiliza la configuración existente de `vercel.json`. El sitio es una aplicación Vite/React estática con rutas de cliente. Si se despliega desde Vercel, se debe usar el directorio raíz del proyecto y conservar el comando de build configurado en el repositorio.

El archivo `README.md` contiene instrucciones de despliegue más detalladas. Este documento existe para dar a otra IA el contexto conceptual y visual necesario antes de modificar el proyecto.

## 13. Decisiones ya tomadas

Se descartó una versión anterior que funcionaba como una página larga con secciones educativas y muchos componentes de curso. También se descartó una interpretación como presentación externa. El producto final es una **web-presentación integrada**: la página es la presentación.

Se eliminaron del contenido visible:

- La marca `academia.emcode`.
- La marca `Academia EmCode`.
- La expresión `Misión 1`.
- La organización por etapas.
- La referencia a seis horas.
- La rúbrica de evaluación.
- La entrega en Vercel y GitHub como parte de la narrativa.
- El Juez Oculto.
- El tono de actividad o reto.

El proyecto puede conservar nombres internos heredados en archivos no visibles, pero cualquier texto que vea el usuario debe respetar la identidad independiente de **Núcleo Cromático**.

## Referencias

[1]: https://react.dev/ "React Documentation"
[2]: https://vite.dev/guide/ "Vite Guide"
[3]: https://vercel.com/docs/frameworks/frontend/vite "Vercel Vite Deployment Documentation"
[4]: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API "MDN Canvas API"
[5]: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API "MDN WebGL API"
