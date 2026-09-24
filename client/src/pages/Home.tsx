import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Atom,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Eye,
  Layers3,
  Lightbulb,
  Maximize2,
  MessageCircle,
  Minimize2,
  Orbit,
  Palette,
  ScanLine,
  Sparkles,
  TerminalSquare,
  Waves,
  Zap,
} from 'lucide-react';

const HERO_IMAGE = '/media/hero-cromatico.jpg';
const CRT_IMAGE = '/media/crt-history.jpg';
const SKETCHPAD_IMAGE = '/media/sketchpad-history.jpg';
const FRAMEBUFFER_IMAGE = '/media/framebuffer-history.jpg';
const GPU_IMAGE = '/media/gpu-history.jpg';
const WEBGL_IMAGE = '/media/webgl-history.jpg';
const PIXEL_IMAGE = '/media/pixel-macro.jpg';
const SPACES_IMAGE = '/media/color-spaces.jpg';
const LAB_IMAGE = '/media/lab-color-sampling.jpg';

type Scene = {
  id: string;
  nav: string;
  eyebrow: string;
  title: string;
  kind: string;
};

const scenes: Scene[] = [
  { id: 'portada', nav: 'Portada', eyebrow: 'Misión 1 · Exposición sobre color digital', title: 'El color piensa en capas.', kind: 'cover' },
  { id: 'objetivo', nav: 'Objetivo', eyebrow: '01 · Qué vamos a entender', title: 'No venimos a memorizar colores.', kind: 'classroom' },
  { id: 'ruta', nav: 'Ruta', eyebrow: '02 · El mapa de la presentación', title: 'De una señal a una decisión.', kind: 'roadmap' },
  { id: 'fundamentos', nav: 'Fundamentos', eyebrow: '03 · La base de toda imagen digital', title: 'El color empieza como luz medida.', kind: 'fundamentals' },
  { id: 'origenes', nav: 'Historia I', eyebrow: '04 · 1950—1963 · La imagen antes de la imagen', title: 'Primero fue una señal.', kind: 'history-origin' },
  { id: 'pantalla', nav: 'Pantalla', eyebrow: '1963—1980 · Cuando la pantalla se volvió superficie', title: 'La computadora aprendió a dibujar.', kind: 'history-screen' },
  { id: 'web', nav: 'Tiempo real', eyebrow: '1990—hoy · De la tarjeta al navegador', title: 'El mundo entró en el píxel.', kind: 'history-web' },
  { id: 'pixel', nav: 'Píxel', eyebrow: 'La unidad mínima que sí guarda una historia', title: 'Antes de ser color, una imagen es memoria.', kind: 'pixel' },
  { id: 'modelos', nav: 'Modelos', eyebrow: '07 · La misma señal, distintas preguntas', title: 'El color cambia cuando cambia la pregunta.', kind: 'models' },
  { id: 'comparacion', nav: 'Comparación', eyebrow: '08 · Elegir el modelo correcto', title: 'No todos los colores se trabajan igual.', kind: 'comparison' },
  { id: 'laboratorio', nav: 'Laboratorio', eyebrow: '09 · Observar · mover · comparar', title: 'El color se puede leer en vivo.', kind: 'lab' },
  { id: 'conversion', nav: 'Conversión', eyebrow: 'RGB → HSV · siete decisiones', title: 'La matemática también puede verse.', kind: 'conversion' },
  { id: 'algoritmo', nav: 'Algoritmo', eyebrow: '11 · Del modelo a una decisión ejecutable', title: 'La intuición se vuelve código.', kind: 'algorithm' },
  { id: 'aplicaciones', nav: 'Aplicaciones', eyebrow: '12 · Lo que hacemos con esta información', title: 'El color ya está tomando decisiones.', kind: 'applications' },
  { id: 'sintesis', nav: 'Síntesis', eyebrow: '13 · Historia · modelo · algoritmo', title: 'Una misma señal. Tres maneras de entenderla.', kind: 'synthesis' },
  { id: 'cierre', nav: 'Salida', eyebrow: 'Una última idea para llevarse', title: 'El tono no es una línea. Es un círculo.', kind: 'closing' },
  { id: 'preguntas', nav: 'Preguntas', eyebrow: 'Cierre · conversación con el salón', title: 'Ahora la conversación es del salón.', kind: 'questions' },
];

const models = [
  { name: 'RGB', label: 'emisión', text: 'Suma intensidades de luz. Es el idioma de las pantallas, los sensores y el video.', example: 'R + G + B', accent: 'red' },
  { name: 'CMY(K)', label: 'materia', text: 'Resta luz con tinta y pigmento. Lo que vemos es lo que el material deja escapar.', example: 'C · M · Y · K', accent: 'yellow' },
  { name: 'HSV', label: 'percepción', text: 'Separa tono, saturación y valor: tres palabras que se parecen más a cómo describimos un color.', example: 'H · S · V', accent: 'blue' },
  { name: 'HSL', label: 'interfaz', text: 'Organiza la luz media y el contraste. Por eso aparece tanto en CSS y sistemas de diseño.', example: 'H · S · L', accent: 'violet' },
];

const historyFacts = [
  ['1951', 'Whirlwind', 'Una pantalla CRT convierte datos de radar en una imagen que puede leerse.'],
  ['1963', 'Sketchpad', 'Ivan Sutherland usa un lápiz óptico para dibujar y editar geometría directamente.'],
  ['1970s', 'Framebuffer', 'La memoria empieza a guardar la pantalla como una cuadrícula de intensidades.'],
];

const originNotes = [
  ['Entrada', 'dato', 'La computadora recibe números: coordenadas, intensidades o mediciones.'],
  ['Proceso', 'regla', 'Un programa transforma esos números con instrucciones repetibles.'],
  ['Salida', 'imagen', 'La pantalla convierte el resultado en luz para que una persona lo interprete.'],
];

const displayFacts = [
  ['Vector', 'líneas y curvas', 'Describe una forma con relaciones geométricas; puede escalarse sin perder precisión.'],
  ['Raster', 'píxeles', 'Describe una imagen como una cuadrícula; cada celda tiene valores de color.'],
  ['Buffer', 'memoria', 'Es el espacio donde se prepara la imagen antes de enviarla a la pantalla.'],
];

const webFacts = [
  ['GPU', 'paralelismo', 'Miles de operaciones pequeñas pueden ejecutarse al mismo tiempo.'],
  ['Shader', 'apariencia', 'Un pequeño programa calcula color, luz, textura y profundidad por fragmento.'],
  ['Canvas', 'superficie', 'El navegador ofrece una superficie donde JavaScript puede dibujar en tiempo real.'],
];

const pixelFacts = [
  ['Resolución', '1920 × 1080', 'Indica cuántas celdas forman una imagen; más píxeles permiten describir más detalle.'],
  ['Profundidad', '8 bits / canal', 'Cada canal puede representar 256 niveles: de 0, ausencia, a 255, máxima intensidad.'],
  ['Alfa', 'transparencia', 'El cuarto valor decide cuánto se mezcla el píxel con lo que existe detrás.'],
];

const modelNotes = [
  ['Tono / H', 'posición', 'El ángulo en la rueda cromática: 0° es rojo, 120° verde y 240° azul.'],
  ['Saturación / S', 'pureza', 'Mide la distancia entre un color intenso y su versión grisácea.'],
  ['Valor / V', 'brillo', 'Representa el canal más luminoso; no es lo mismo que la saturación.'],
];

const conversionSteps = [
  ['01', 'Normalizar', 'r′=.25 · g′=.50 · b′=.75', 'Cada canal pasa de 0—255 a 0—1.'],
  ['02', 'Buscar extremos', 'Cmax=.75 · Cmin=.25', 'La señal revela quién domina y quién queda abajo.'],
  ['03', 'Medir delta', 'Δ=.75−.25=.50', 'La distancia entre extremos dice cuánta diferencia cromática existe.'],
  ['04', 'Calcular valor', 'V=.75 → 75%', 'El canal más intenso determina el brillo máximo.'],
  ['05', 'Calcular saturación', 'S=.50/.75 → 67%', 'La pureza depende de cuánto se separan los canales.'],
  ['06', 'Encontrar tono', 'H=210°', 'El canal dominante elige el sector de la rueda.'],
  ['07', 'Devolver HSV', 'HSV(210°,67%,75%)', 'La señal se vuelve una descripción que una persona puede leer.'],
];

const samplePoints = [
  { name: 'Blanco', rgb: [244, 247, 255], note: 'luz completa · baja saturación', position: 'sample-white' },
  { name: 'Rojo', rgb: [235, 52, 92], note: 'canal R · tono dominante', position: 'sample-red' },
  { name: 'Cian', rgb: [46, 217, 195], note: 'mezcla G + B · alta pureza', position: 'sample-cyan' },
  { name: 'Violeta', rgb: [143, 91, 255], note: 'azul + rojo · tono profundo', position: 'sample-violet' },
] as const;

function getHsv([r, g, b]: number[]) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let hue = 0;
  if (delta !== 0) {
    if (max === r) hue = 60 * (((g - b) / delta) % 6);
    else if (max === g) hue = 60 * ((b - r) / delta + 2);
    else hue = 60 * ((r - g) / delta + 4);
  }
  return {
    hue: Math.round((hue + 360) % 360),
    saturation: max === 0 ? 0 : Math.round((delta / max) * 100),
    value: Math.round((max / 255) * 100),
    max,
    min,
    delta,
  };
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>;
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={`animate-item ${className}`} style={{ '--delay': `${delay}ms` } as CSSProperties}>{children}</div>;
}

function Lab({ values, setValues }: { values: number[]; setValues: (next: number[]) => void }) {
  const hsv = getHsv(values);
  const rgbText = values.join(', ');
  return (
    <div className="lab-console">
      <div className="lab-inputs">
        <div className="lab-console-head"><span>Entrada RGB</span><small>0—255 / señal viva</small></div>
        {['R', 'G', 'B'].map((channel, index) => (
          <label className={`lab-channel channel-${channel.toLowerCase()}`} key={channel}>
            <div><span>{channel}</span><strong>{values[index]}</strong></div>
            <input type="range" min="0" max="255" value={values[index]} aria-label={`Canal ${channel}`} onChange={(event) => setValues(values.map((value, itemIndex) => itemIndex === index ? Number(event.target.value) : value))} />
          </label>
        ))}
        <div className="lab-equation"><span>RGB({rgbText})</span><ChevronRight size={14} /><b>HSV</b></div>
      </div>
      <div className="lab-readout">
        <div className="lab-swatch" style={{ background: `rgb(${values[0]}, ${values[1]}, ${values[2]})` }}><small>señal actual</small><strong>rgb({rgbText})</strong></div>
        <div className="lab-metrics"><div><small>H · tono</small><strong>{hsv.hue}°</strong><span>ángulo</span></div><div><small>S · saturación</small><strong>{hsv.saturation}%</strong><span>pureza</span></div><div><small>V · valor</small><strong>{hsv.value}%</strong><span>brillo</span></div></div>
      </div>
    </div>
  );
}

export default function Home() {
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const guidedScrollRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<'down' | 'up'>('down');
  const [step, setStep] = useState(0);
  const [rgb, setRgb] = useState([64, 128, 192]);
  const [sample, setSample] = useState(0);
  const [focusStep, setFocusStep] = useState(-1);
  const [isPresenting, setIsPresenting] = useState(false);
  const activeScene = scenes[activeIndex];
  const activeSample = samplePoints[sample];

  const togglePresentation = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await document.documentElement.requestFullscreen();
  };

  const getFocusTargets = () => {
    const section = sectionRefs.current[activeIndex];
    if (!section) return [] as HTMLElement[];
    const candidates = Array.from(section.querySelectorAll<HTMLElement>([
      '.animate-item', '.learning-card', '.roadmap-step', '.definition-list > div', '.channel-bar',
      '.fact-row > div', '.info-band > div', '.model-row', '.model-notes > div', '.sample-list > button',
      '.conversion-step', '.decision-branch', '.application-card', '.synthesis-card', '.image-focus',
      '.pixel-data', '.lab-console', '.conversion-result', '.formula-note', '.algorithm-note',
      '.application-takeaway', '.teacher-prompt', '.question-card', '.question-prompt', '.question-cta',
    ].join(',')));
    return candidates.filter((element) => !candidates.some((child) => child !== element && element.contains(child)));
  };

  const setScene = (nextIndex: number, shouldScroll = true) => {
    const next = Math.max(0, Math.min(scenes.length - 1, nextIndex));
    if (next !== activeIndex) {
      setDirection(next > activeIndex ? 'down' : 'up');
      setLeavingIndex(activeIndex);
      window.setTimeout(() => setLeavingIndex(null), 650);
      setActiveIndex(next);
      setStep(0);
      setFocusStep(-1);
      window.history.replaceState(null, '', `#${scenes[next].id}`);
    }
    if (shouldScroll) {
      guidedScrollRef.current = true;
      sectionRefs.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => { guidedScrollRef.current = false; }, 1700);
    }
  };

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const found = scenes.findIndex((scene) => scene.id === hash);
    if (found >= 0) {
      setActiveIndex(found);
      window.setTimeout(() => sectionRefs.current[found]?.scrollIntoView({ block: 'start' }), 0);
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => setIsPresenting(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (guidedScrollRef.current) return;
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const next = Number((visible.target as HTMLElement).dataset.index);
      if (Number.isNaN(next) || next === activeIndex) return;
      setDirection(next > activeIndex ? 'down' : 'up');
      setLeavingIndex(activeIndex);
      window.setTimeout(() => setLeavingIndex(null), 650);
      setActiveIndex(next);
      setStep(0);
      setFocusStep(-1);
      window.history.replaceState(null, '', `#${scenes[next].id}`);
    }, { threshold: [0.58] });
    sectionRefs.current.forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, [activeIndex]);

  useEffect(() => {
    const targets = getFocusTargets();
    const section = sectionRefs.current[activeIndex];
    const zoomSurface = section?.querySelector<HTMLElement>('.section-inner');
    targets.forEach((target, index) => {
      target.classList.toggle('sequence-hidden', focusStep < 0 || index > focusStep);
      target.classList.toggle('sequence-focused', index === focusStep);
      target.setAttribute('aria-hidden', focusStep < 0 || index > focusStep ? 'true' : 'false');
    });
    const focused = targets[focusStep];
    let focusScrollTimer: number | undefined;
    const updateZoomOrigin = () => {
      if (!focused || !zoomSurface) return;
      const sectionRect = zoomSurface.getBoundingClientRect();
      const targetRect = focused.getBoundingClientRect();
      const x = ((targetRect.left + targetRect.width / 2 - sectionRect.left) / sectionRect.width) * 100;
      const y = ((targetRect.top + targetRect.height / 2 - sectionRect.top) / sectionRect.height) * 100;
      zoomSurface.style.setProperty('--zoom-x', `${Math.max(0, Math.min(100, x))}%`);
      zoomSurface.style.setProperty('--zoom-y', `${Math.max(0, Math.min(100, y))}%`);
    };
    if (focused) {
      guidedScrollRef.current = true;
      updateZoomOrigin();
      focused.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      focusScrollTimer = window.setTimeout(() => { guidedScrollRef.current = false; }, 1700);
    } else {
      guidedScrollRef.current = false;
    }
    return () => {
      if (focusScrollTimer) window.clearTimeout(focusScrollTimer);
      zoomSurface?.style.removeProperty('--zoom-x');
      zoomSurface?.style.removeProperty('--zoom-y');
      targets.forEach((target) => {
      target.classList.remove('sequence-hidden', 'sequence-focused');
      target.removeAttribute('aria-hidden');
      });
    };
  }, [activeIndex, focusStep]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const targets = getFocusTargets();
      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault();
        if (focusStep < targets.length - 1) setFocusStep((value) => value + 1);
        else setScene(activeIndex + 1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (focusStep < targets.length - 1) setFocusStep((value) => value + 1);
        else setScene(activeIndex + 1);
      }
      if (event.key === 'ArrowUp' || event.key === 'PageUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        if (focusStep > 0) setFocusStep((value) => value - 1);
        else if (focusStep === 0) setFocusStep(-1);
        else setScene(activeIndex - 1);
      }
      if (event.key === 'Home') { event.preventDefault(); setScene(0); }
      if (event.key === 'End') { event.preventDefault(); setScene(scenes.length - 1); }
      if (event.key === 'Enter' && activeScene.id === 'conversion') setStep((value) => Math.min(6, value + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, activeScene.id, focusStep]);

  const progress = useMemo(() => `${Math.round(((activeIndex + 1) / scenes.length) * 100)}%`, [activeIndex]);
  const sceneClass = (index: number) => `vertical-section scene-${scenes[index].kind} ${activeIndex === index ? 'is-active sequence-controlled' : ''} ${leavingIndex === index ? `is-leaving leave-${direction}` : ''}`;
  const selectSample = (index: number) => { setSample(index); setRgb([...samplePoints[index].rgb]); };

  return (
    <main className={`vertical-experience ${isPresenting ? 'is-presenting' : ''}`} aria-label="Exposición vertical sobre RGB, HSV y algoritmos de color">
      <header className="floating-header">
        <button className="floating-brand" onClick={() => setScene(0)} aria-label="Volver al inicio"><BrandMark /><span><strong>Núcleo Cromático</strong><small>exposición visual · 2026</small></span></button>
        <div className="header-progress"><span>↓ aparece · → enfoca</span><i><b style={{ width: progress }} /></i><strong>{String(activeIndex + 1).padStart(2, '0')}<em>/</em>{String(scenes.length).padStart(2, '0')}</strong><button className="present-button" onClick={togglePresentation} aria-label={isPresenting ? 'Salir de pantalla completa' : 'Presentar en pantalla completa'}>{isPresenting ? <Minimize2 size={14} /> : <Maximize2 size={14} />}<span>{isPresenting ? 'Salir' : 'Presentar'}</span></button></div>
      </header>

      <nav className="scene-rail" aria-label="Navegación de la exposición">
        {scenes.map((scene, index) => <button key={scene.id} className={activeIndex === index ? 'is-active' : ''} onClick={() => setScene(index)} aria-label={`Ir a ${scene.nav}`}><span className="rail-dot" /><span className="rail-label">{scene.nav}</span></button>)}
      </nav>

      {scenes.map((scene, index) => (
        <section key={scene.id} id={scene.id} data-index={index} ref={(element) => { sectionRefs.current[index] = element; }} className={sceneClass(index)} aria-labelledby={`${scene.id}-title`}>
          <div className="section-wash" />
          <div className="section-inner">
            <div className="scene-meta"><span>{scene.eyebrow}</span><span className="meta-line" /><span>{String(index + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}</span></div>

            {scene.id === 'portada' && <div className="cover-layout"><div className="cover-copy"><Reveal className="eyebrow"><Sparkles size={14} /> una lectura visual del color digital</Reveal><Reveal delay={80}><h1 id="portada-title">El color<br /><em>piensa</em> en capas.</h1></Reveal><Reveal delay={150}><p>De la luz que emite una pantalla a la decisión que ejecuta un algoritmo: una historia visual para entender cómo una señal se vuelve lenguaje.</p></Reveal><Reveal delay={220}><button className="outline-cta" onClick={() => setScene(1)}>Comenzar el recorrido <ArrowDown size={16} /></button></Reveal><Reveal className="cover-note" delay={290}><span>una señal</span><i>→</i><span>una percepción</span><i>→</i><span>una decisión</span></Reveal></div><Reveal className="cover-art" delay={110}><div className="cover-image"><img src={HERO_IMAGE} alt="Espectro de luz RGB que se transforma en un círculo HSV" /><div className="image-grain" /><span className="image-tag tag-a">RGB / INPUT</span><span className="image-tag tag-b">HSV / PERCEPTION</span><div className="orbit-ring ring-a" /><div className="orbit-ring ring-b" /><div className="cover-core"><span>H</span><span>S</span><span>V</span></div></div><p className="image-caption">una imagen también puede ser un argumento</p></Reveal><button className="scroll-cue" onClick={() => setScene(1)} aria-label="Bajar a la siguiente sección"><span>desliza para entrar</span><ChevronDown size={16} /></button></div>}

            {scene.id === 'objetivo' && <div className="classroom-layout"><Reveal className="classroom-lead"><span className="section-stamp">01 / objetivo de la misión</span><h2 id="objetivo-title">No venimos a<br /><em>memorizar colores.</em></h2><p className="lead">Venimos a entender cómo una computadora convierte luz en información, cómo esa información se organiza y cómo puede convertirse en una decisión visual.</p><div className="teacher-prompt"><Lightbulb size={18} /><div><b>Pregunta guía para el salón</b><span>¿Qué tiene que pasar para que una máquina pueda “ver” un color?</span></div></div></Reveal><Reveal className="learning-cards" delay={120}><div className="learning-card"><span>01</span><Eye size={20} /><b>Observar</b><p>Reconocer la diferencia entre luz, imagen y color percibido.</p></div><div className="learning-card"><span>02</span><Atom size={20} /><b>Organizar</b><p>Comparar RGB, CMYK, HSV y HSL según el problema que resuelven.</p></div><div className="learning-card"><span>03</span><TerminalSquare size={20} /><b>Explicar</b><p>Seguir una conversión RGB → HSV y leerla como algoritmo.</p></div></Reveal></div>}

            {scene.id === 'ruta' && <div className="roadmap-layout"><Reveal className="roadmap-copy"><span className="section-stamp">02 / mapa de la presentación</span><h2 id="ruta-title">Tres preguntas<br /><em>para recorrerla.</em></h2><p className="lead">Cada bloque responde una pregunta distinta. Así la exposición no es una lista de definiciones: es una historia que avanza.</p></Reveal><div className="roadmap-steps"><Reveal className="roadmap-step" delay={80}><b>01</b><div><strong>¿De dónde sale la imagen?</strong><span>Historia: CRT, Sketchpad, raster, GPU y WebGL.</span></div><ArrowDown size={18} /></Reveal><Reveal className="roadmap-step" delay={150}><b>02</b><div><strong>¿Cómo se guarda el color?</strong><span>Fundamentos: píxel, canales, resolución y modelos.</span></div><ArrowDown size={18} /></Reveal><Reveal className="roadmap-step" delay={220}><b>03</b><div><strong>¿Cómo decide la máquina?</strong><span>Laboratorio, conversión, algoritmo y aplicaciones.</span></div><Check size={18} /></Reveal></div></div>}

            {scene.id === 'fundamentos' && <div className="fundamentals-layout"><div className="fundamentals-copy"><Reveal><span className="section-stamp">03 / conceptos base</span><h2 id="fundamentos-title">El color empieza<br /><em>como luz medida.</em></h2></Reveal><Reveal delay={100}><p className="lead">Una pantalla no guarda “rojo” como una palabra. Guarda intensidades numéricas que, juntas, producen una experiencia visual.</p></Reveal><Reveal className="definition-list" delay={180}><div><b>Luz</b><span>energía que emite la pantalla</span></div><div><b>Señal</b><span>números que describen esa luz</span></div><div><b>Percepción</b><span>lo que interpreta nuestro sistema visual</span></div></Reveal></div><Reveal className="channel-board" delay={130}><div className="channel-board-head"><span>Una imagen RGB está formada por tres canales</span><small>cada canal · 0—255</small></div><div className="channel-bars"><div className="channel-bar bar-r"><b>R</b><span style={{ width: '82%' }} /><strong>rojo · intensidad 210</strong></div><div className="channel-bar bar-g"><b>G</b><span style={{ width: '44%' }} /><strong>verde · intensidad 112</strong></div><div className="channel-bar bar-b"><b>B</b><span style={{ width: '68%' }} /><strong>azul · intensidad 174</strong></div></div><div className="fundamentals-result"><small>la mezcla produce</small><strong>rgb(210, 112, 174)</strong><span>un magenta apagado</span></div></Reveal></div>}

            {scene.id === 'origenes' && <div className="history-origin-layout"><Reveal className="story-copy"><span className="section-stamp">01 / origen</span><h2 id="origenes-title">Primero fue<br /><em>una señal.</em></h2><p className="lead">Antes de que existieran las interfaces, la computadora ya intentaba convertir algo invisible en una forma que el ojo pudiera seguir.</p><p>En los años cincuenta, los tubos de rayos catódicos no eran decoración: eran salida, memoria temporal y superficie de lectura. Una línea luminosa podía representar una trayectoria, un radar o una decisión.</p><div className="fact-row">{historyFacts.map(([year, name, text], index) => <div key={name}><b>{year}</b><strong>{name}</strong><span>{text}</span><small>0{index + 1}</small></div>)}</div><div className="info-band origin-band">{originNotes.map(([label, title, text]) => <div key={label}><small>{label}</small><b>{title}</b><span>{text}</span></div>)}</div></Reveal><Reveal className="story-image" delay={140}><div className="image-focus image-focus-tall"><img src={CRT_IMAGE} alt="Monitor CRT y trazador mecánico en un laboratorio de los años cincuenta" /><span className="image-index">archivo / 01</span><span className="image-caption-over">la pantalla como instrumento</span></div><p>La primera imagen digital no buscaba verse bonita. Buscaba hacer visible una variable.</p></Reveal></div>}

            {scene.id === 'pantalla' && <div className="history-screen-layout"><Reveal className="screen-image-main"><div className="image-focus"><img src={SKETCHPAD_IMAGE} alt="Visualización conceptual de Sketchpad y un lápiz óptico" /><span className="image-index">archivo / 02</span><div className="image-overlay-label"><b>SKETCHPAD</b><small>1963 · Ivan Sutherland</small></div></div></Reveal><div className="screen-copy"><Reveal><span className="section-stamp">02 / interacción</span><h2 id="pantalla-title">La computadora<br /><em>aprendió a dibujar.</em></h2></Reveal><Reveal delay={100}><p className="lead">Sketchpad cambió la relación con la pantalla: ya no era únicamente una salida. Podía responder.</p><p>Con un lápiz óptico, el usuario seleccionaba puntos, trazaba líneas, imponía restricciones y veía cómo la geometría obedecía. Ese gesto contiene el origen de casi toda interfaz gráfica: mirar, tocar, corregir.</p></Reveal><Reveal className="quote-card" delay={180}><span>“</span><div><strong>La pantalla dejó de ser una ventana.</strong><small>Se convirtió en un espacio de pensamiento.</small></div></Reveal><Reveal className="info-band compact-band" delay={230}>{displayFacts.map(([label, title, text]) => <div key={label}><small>{label}</small><b>{title}</b><span>{text}</span></div>)}</Reveal></div><Reveal className="screen-mini" delay={230}><div className="image-focus"><img src={FRAMEBUFFER_IMAGE} alt="Matriz luminosa que representa un framebuffer y memoria de píxeles" /><span className="image-index">archivo / 03</span></div><p><b>1970s / raster</b> La imagen empieza a vivir en una cuadrícula de memoria.</p></Reveal></div>}

            {scene.id === 'web' && <div className="history-web-layout"><div className="web-copy"><Reveal><span className="section-stamp">03 / aceleración</span><h2 id="web-title">El mundo entró<br /><em>en el píxel.</em></h2></Reveal><Reveal delay={100}><p className="lead">Las GPU hicieron paralelo lo que antes era lento. Después, el navegador convirtió esa capacidad en una herramienta cotidiana.</p><p>Geometría, sombreado, texturas y partículas dejaron de vivir solamente en estaciones de trabajo. Con Canvas y WebGL, una página podía convertirse en un laboratorio visual.</p></Reveal><Reveal className="web-stats" delay={190}><div><b>1990s</b><span>GPU y 3D en tiempo real</span></div><div><b>2011+</b><span>WebGL en el navegador</span></div><div><b>hoy</b><span>código como materia visual</span></div></Reveal><Reveal className="info-band compact-band" delay={250}>{webFacts.map(([label, title, text]) => <div key={label}><small>{label}</small><b>{title}</b><span>{text}</span></div>)}</Reveal></div><Reveal className="web-image" delay={120}><div className="image-focus image-focus-wide"><img src={WEBGL_IMAGE} alt="Esfera de partículas y arcos luminosos como metáfora de WebGL" /><div className="web-image-glow" /><span className="image-index">archivo / 05</span><span className="image-caption-over">de la tarjeta gráfica al canvas</span></div><div className="image-stack"><img src={GPU_IMAGE} alt="Procesador gráfico con objeto tridimensional de alambre" /><span>GPU / 3D</span></div></Reveal></div>}

            {scene.id === 'pixel' && <div className="pixel-layout"><div className="pixel-copy"><Reveal><span className="section-stamp">04 / memoria visual</span><h2 id="pixel-title">Antes de ser color,<br /><em>una imagen es memoria.</em></h2></Reveal><Reveal delay={100}><p className="lead">La pantalla muestra una cuadrícula. El programa guarda un vector. El índice lineal es el puente entre ambas cosas.</p><p>Un píxel no es un punto flotando: es una posición con cuatro valores contiguos. Rojo, verde, azul y alfa. La imagen aparece cuando esos bytes se leen en el orden correcto.</p></Reveal><Reveal className="memory-path" delay={180}><span>coordenadas</span><ArrowRight size={15} /><span>píxel</span><ArrowRight size={15} /><span>RGBA</span></Reveal></div><Reveal className="pixel-focus" delay={120}><div className="pixel-image"><img src={PIXEL_IMAGE} alt="Macro de subpíxeles rojos, verdes y azules formando una imagen digital" /><span className="image-caption-over">cada color empieza como una celda</span></div><div className="pixel-data"><div className="pixel-grid">{Array.from({ length: 16 }).map((_, index) => <div className={index === 6 ? 'selected' : ''} key={index}>{index === 6 ? <><b>#06</b><small>(2,1)</small></> : <span>{index % 4},{Math.floor(index / 4)}</span>}</div>)}</div><div className="pixel-equation"><span>índice = (y × ancho + x) × 4</span><b>(1 × 4 + 2) × 4 = 24</b></div><div className="byte-strip"><span className="byte-r">R <b>24</b></span><span className="byte-g">G <b>25</b></span><span className="byte-b">B <b>26</b></span><span className="byte-a">A <b>27</b></span></div><div className="info-band compact-band pixel-band">{pixelFacts.map(([label, title, text]) => <div key={label}><small>{label}</small><b>{title}</b><span>{text}</span></div>)}</div></div></Reveal></div>}

            {scene.id === 'modelos' && <div className="models-layout"><div className="models-copy"><Reveal><span className="section-stamp">05 / modelos</span><h2 id="modelos-title">El color cambia<br /><em>cuando cambia la pregunta.</em></h2></Reveal><Reveal delay={100}><p className="lead">No existe un modelo “más verdadero” que otro. Cada uno acomoda la señal para que una tarea se vuelva más clara.</p></Reveal><Reveal className="spaces-image" delay={160}><img src={SPACES_IMAGE} alt="Espacios de color RGB, CMY, HSV y HSL representados como formas luminosas" /><span>cuatro geometrías para una misma luz</span></Reveal><Reveal className="model-notes" delay={230}>{modelNotes.map(([label, title, text]) => <div key={label}><b>{label}</b><strong>{title}</strong><span>{text}</span></div>)}</Reveal></div><div className="model-list">{models.map((model, index) => <Reveal className={`model-row model-${model.accent}`} delay={index * 70} key={model.name}><div className="model-row-top"><b>{model.name}</b><span>{model.label}</span><small>0{index + 1}</small></div><p>{model.text}</p><code>{model.example}</code></Reveal>)}</div></div>}

            {scene.id === 'comparacion' && <div className="comparison-layout"><Reveal className="comparison-copy"><span className="section-stamp">08 / comparación</span><h2 id="comparacion-title">Elegir el modelo<br /><em>es parte del diseño.</em></h2><p className="lead">La misma luz puede describirse de cuatro maneras. La decisión depende de si estamos emitiendo, imprimiendo, ajustando una interfaz o hablando de percepción.</p><div className="comparison-question"><span>Pregunta práctica</span><b>¿Qué necesito controlar?</b><small>luz · tinta · percepción · contraste</small></div></Reveal><Reveal className="comparison-table" delay={120}><div className="comparison-table-head"><span>Modelo</span><span>Sirve para</span><span>Piensa en</span></div><div><b className="cmp-rgb">RGB</b><span>pantallas, cámaras, video</span><strong>intensidad de luz</strong></div><div><b className="cmp-cmyk">CMYK</b><span>impresión, tintas, papel</span><strong>absorción de luz</strong></div><div><b className="cmp-hsv">HSV</b><span>selectores, edición, visión</span><strong>tono y pureza</strong></div><div><b className="cmp-hsl">HSL</b><span>CSS, temas, interfaces</span><strong>luz y contraste</strong></div></Reveal></div>}

            {scene.id === 'laboratorio' && <div className="lab-layout"><div className="lab-copy"><Reveal><span className="section-stamp">06 / laboratorio</span><h2 id="laboratorio-title">El color se puede<br /><em>leer en vivo.</em></h2></Reveal><Reveal delay={100}><p className="lead">Aquí la teoría deja de ser una definición. Mueve la señal, cambia la percepción y observa cómo el mismo RGB se reorganiza en HSV.</p></Reveal><Reveal className="sample-list" delay={180}>{samplePoints.map((point, index) => <button key={point.name} className={sample === index ? 'is-selected' : ''} onClick={() => selectSample(index)}><span className={`sample-dot ${point.position}`} /><span><b>{point.name}</b><small>{point.note}</small></span><ChevronRight size={15} /></button>)}</Reveal></div><div className="lab-visual"><Reveal className="lab-image-focus" delay={110}><div className="image-focus image-focus-lab"><img src={LAB_IMAGE} alt="Laboratorio de color digital con monitor y sensor RGB iluminado" /><div className="lab-image-overlay" /><span className="image-index">instrumento / 01</span><span className="image-caption-over">muestra cromática / luz / sensor</span><div className={`lab-point point-a ${activeSample.position}`} /><div className="lab-point point-b" /><div className="lab-point point-c" /></div></Reveal><Reveal delay={210}><Lab values={rgb} setValues={setRgb} /></Reveal></div></div>}

            {scene.id === 'conversion' && <div className="conversion-layout"><div className="conversion-copy"><Reveal><span className="section-stamp">07 / conversión</span><h2 id="conversion-title">La matemática<br /><em>también puede verse.</em></h2></Reveal><Reveal delay={100}><p className="lead">RGB(64, 128, 192) no es solo una tupla. Es una ruta: comparar, medir, decidir y devolver una forma más humana de nombrar el color.</p></Reveal><Reveal className="conversion-result" delay={180}><small>caso de estudio</small><strong>RGB(64, 128, 192)</strong><span>→ HSV(210°, 67%, 75%)</span></Reveal><Reveal className="enter-hint" delay={240}><Zap size={14} /> Presiona Enter o toca una tarjeta para avanzar</Reveal><Reveal className="formula-note" delay={290}><b>¿Por qué HSV?</b><span>Porque dos colores con el mismo brillo pueden sentirse completamente distintos. Separar tono, pureza y luz permite comparar, ajustar y diseñar con más control.</span></Reveal></div><div className="conversion-track">{conversionSteps.map((item, index) => <button className={`conversion-step ${index <= step ? 'is-revealed' : ''}`} key={item[0]} onClick={() => setStep(index)}><span>{item[0]}</span><div><b>{item[1]}</b><strong>{item[2]}</strong><small>{item[3]}</small></div><i /></button>)}</div></div>}

            {scene.id === 'algoritmo' && <div className="algorithm-layout"><Reveal className="algorithm-copy"><span className="section-stamp">08 / algoritmo</span><h2 id="algoritmo-title">La intuición<br /><em>se vuelve código.</em></h2><p className="lead">El algoritmo no adivina el tono. Primero pregunta si existe diferencia; después descubre qué canal domina.</p><p>Una buena explicación no esconde las condiciones. Las convierte en un mapa que se puede seguir con el dedo.</p></Reveal><Reveal className="decision-map" delay={120}><div className="decision-root"><small>pregunta inicial</small><strong>¿Δ = 0?</strong><span>¿Todos los canales son iguales?</span></div><div className="decision-connector connector-split" /><div className="decision-branch branch-neutral"><small>SÍ · acromático</small><strong>H=0° · S=0%</strong><span>gris, blanco o negro</span></div><div className="decision-branch branch-color"><small>NO · hay color</small><strong>¿qué canal domina?</strong><span>el máximo decide el sector</span></div><div className="decision-connector connector-three" /><div className="decision-branch branch-r"><small>R domina</small><strong>60 × ((G−B)/Δ)</strong><span>rojo → amarillo</span></div><div className="decision-branch branch-g"><small>G domina</small><strong>60 × ((B−R)/Δ + 2)</strong><span>verde → cian</span></div><div className="decision-branch branch-b"><small>B domina</small><strong>60 × ((R−G)/Δ + 4)</strong><span>azul → magenta</span></div><div className="decision-return"><TerminalSquare size={15} /><span>si H &lt; 0°, sumar 360°</span><ArrowRight size={14} /><b>devolver {`{ h, s, v }`}</b></div><div className="algorithm-note"><b>La idea clave</b><span>El algoritmo no inventa un color: reorganiza información existente para que una máquina pueda tomar una decisión consistente.</span></div></Reveal></div>}

            {scene.id === 'aplicaciones' && <div className="applications-layout"><Reveal className="applications-copy"><span className="section-stamp">12 / aplicaciones</span><h2 id="aplicaciones-title">El color ya está<br /><em>tomando decisiones.</em></h2><p className="lead">Cada vez que una interfaz cambia de estado, una cámara corrige una imagen o un videojuego ilumina una superficie, hay un modelo de color trabajando detrás.</p></Reveal><div className="application-grid"><Reveal className="application-card app-ui" delay={70}><Palette size={19} /><b>Interfaces</b><p>Un botón puede comunicar estado: disponible, activo, error o éxito.</p><small>HSV / HSL</small></Reveal><Reveal className="application-card app-photo" delay={130}><Eye size={19} /><b>Fotografía</b><p>La exposición y el balance de blancos cambian la relación entre canales.</p><small>RGB / RAW</small></Reveal><Reveal className="application-card app-game" delay={190}><Waves size={19} /><b>Videojuegos</b><p>Shaders calculan luz, textura, sombras y profundidad en tiempo real.</p><small>GPU / shader</small></Reveal><Reveal className="application-card app-access" delay={250}><Check size={19} /><b>Accesibilidad</b><p>El contraste y la diferencia de luminosidad ayudan a que la información sea legible.</p><small>luminancia / contraste</small></Reveal></div><Reveal className="application-takeaway" delay={330}><Zap size={16} /><span>Idea para presentar:</span><b>el color no solo decora; también informa, orienta y permite interactuar.</b></Reveal></div>}

            {scene.id === 'sintesis' && <div className="synthesis-layout"><Reveal className="synthesis-copy"><span className="section-stamp">09 / síntesis</span><h2 id="sintesis-title">Una misma señal.<br /><em>Tres formas de entenderla.</em></h2><p className="lead">La historia explica de dónde viene. El modelo ordena qué significa. El algoritmo muestra cómo puede actuar.</p></Reveal><div className="synthesis-columns">{[{ icon: Layers3, number: '01', title: 'Contexto', text: 'La imagen digital aprendió a mirar resolviendo una limitación después de otra.' }, { icon: Palette, number: '02', title: 'Modelo', text: 'RGB, HSV y HSL no cambian la luz: cambian la manera de nombrarla.' }, { icon: Code2, number: '03', title: 'Algoritmo', text: 'Una idea clara se puede traducir en decisiones que una máquina ejecuta.' }].map(({ icon: Icon, number, title, text }, index) => <Reveal className={`synthesis-card synthesis-card-${index + 1}`} delay={index * 100} key={number}><Icon size={19} /><small>{number} / {title}</small><h3>{text}</h3><span className="synthesis-arrow">↗</span></Reveal>)}</div></div>}

            {scene.id === 'cierre' && <div className="closing-layout"><Reveal className="closing-copy"><span className="section-stamp">10 / salida</span><h2 id="cierre-title">El tono no es<br /><em>una línea.</em></h2><p className="lead">Es un círculo: una posición entre otras posiciones, una relación entre luz y percepción, una decisión que puede explicarse.</p><p>Cuando puedas pasar de la historia al modelo y del modelo al código, ya no estás memorizando color. Estás viendo cómo piensa.</p><button className="outline-cta" onClick={() => setScene(0)}>Volver al inicio <ArrowLeft size={16} /></button></Reveal><Reveal className="closing-orbit" delay={140}><div className="closing-ring ring-outer" /><div className="closing-ring ring-mid" /><div className="closing-ring ring-inner" /><div className="closing-orbit-core"><Orbit size={30} /><span>H</span></div><b className="closing-label label-rgb">RGB</b><b className="closing-label label-hsv">HSV</b><b className="closing-label label-code">CODE</b></Reveal></div>}

            {scene.id === 'preguntas' && <div className="questions-layout"><Reveal className="question-lead"><span className="section-stamp">11 / conversación</span><h2 id="preguntas-title">Cerramos el tema.<br /><em>Abrimos la conversación.</em></h2><p className="lead">Primero pregunta. Después escucha. Usa la flecha derecha para revelar una respuesta sugerida y conectar lo que dijo el salón con la exposición.</p><div className="question-cta"><MessageCircle size={18} /><div><b>Momento de preguntas</b><span>Máximo tres intervenciones. Una respuesta breve de cada equipo.</span></div></div></Reveal><div className="question-grid"><div className="question-pair"><Reveal className="question-card" delay={100}><span>01</span><b>Para pensar</b><p>¿En qué momento una imagen deja de ser solo datos y se convierte en una experiencia visual?</p></Reveal><Reveal className="answer-reveal" delay={150}><small>Respuesta sugerida</small><p>Cuando los valores de los píxeles se convierten en luz y nuestro sistema visual los interpreta como forma, color y significado.</p></Reveal></div><div className="question-pair"><Reveal className="question-card" delay={180}><span>02</span><b>Para conectar</b><p>¿Dónde han visto que una interfaz use el color para indicar una decisión o un estado?</p></Reveal><Reveal className="answer-reveal" delay={230}><small>Respuesta sugerida</small><p>En alertas, botones y mensajes: verde confirma, rojo advierte, amarillo previene y azul informa. El color debe acompañarse con texto o iconos.</p></Reveal></div><div className="question-pair"><Reveal className="question-card" delay={260}><span>03</span><b>Para discutir</b><p>Si diseñaran una app, ¿qué modelo usarían y por qué?</p></Reveal><Reveal className="answer-reveal" delay={310}><small>Respuesta sugerida</small><p>HSL o HSV para elegir colores de forma intuitiva; RGB para mostrarlos en pantalla y CMYK si el destino fuera impresión.</p></Reveal></div></div><Reveal className="final-conclusion" delay={390}><span>Idea para cerrar</span><i /><b>El color digital no solo representa información: comunica, guía decisiones y construye experiencias.</b></Reveal></div>}
          </div>
        </section>
      ))}
    </main>
  );
}
