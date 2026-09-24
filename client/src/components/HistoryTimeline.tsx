import React from 'react';

const events = [
  { year: '1950s', title: 'La imagen como señal', text: 'CRT, trazadores y equipos experimentales abren la puerta a representar fenómenos con luz.', image: '/media/crt-history.jpg', source: 'Computer History Museum', tone: 'green' },
  { year: '1963', title: 'Sketchpad', text: 'Ivan Sutherland convierte la pantalla en un espacio de interacción directa con lápiz óptico.', image: '/media/sketchpad-history.jpg', source: 'MIT Lincoln Laboratory', tone: 'orange' },
  { year: '70s–80s', title: 'Raster y framebuffer', text: 'La memoria empieza a mapear cada posición: una celda, un píxel, una coordenada.', image: '/media/framebuffer-history.jpg', source: 'Xerox PARC / Framebuffer', tone: 'blue' },
  { year: '90s–00s', title: 'GPU y 3D', text: 'El hardware paralelo acelera geometría, sombreado y visualización en tiempo real.', image: '/media/gpu-history.jpg', source: 'NVIDIA / gráficos programables', tone: 'violet' },
  { year: '2011+', title: 'Canvas y WebGL', text: 'El navegador se vuelve lienzo: cualquier dispositivo puede dibujar con código.', image: '/media/webgl-history.jpg', source: 'MDN Web Docs / Khronos', tone: 'pink' },
];

export function HistoryTimeline() {
  return (
    <div className="history-view reveal-up">
      <div className="history-heading">
        <div><span className="section-number">03</span><h2>La imagen digital<br /><em>aprendió a mirar.</em></h2><p>Un recorrido breve: de la señal electrónica al píxel programable. Cada momento resuelve una limitación y abre una posibilidad.</p></div>
        <div className="history-side-note"><span>1950</span><i /><span>hoy</span><small>cinco saltos<br />de lenguaje</small></div>
      </div>
      <div className="history-strip">
        {events.map((event, index) => (
          <article className={`history-card history-${event.tone}`} key={event.year}>
            <div className="history-image-wrap"><img src={event.image} alt={`Referencia visual: ${event.title}`} /><div className="history-image-shade" /><span className="history-index">0{index + 1}</span><span className="history-year">{event.year}</span></div>
            <div className="history-card-body"><span className="history-kicker">{index === 0 ? 'señal' : index === 1 ? 'interacción' : index === 2 ? 'memoria' : index === 3 ? 'aceleración' : 'web'}</span><h3>{event.title}</h3><p>{event.text}</p><span className="history-source">↗ {event.source}</span></div>
          </article>
        ))}
      </div>
      <div className="history-bottom"><span><span className="timeline-pulse" /> de salida → interacción → memoria → simulación → navegador</span><span>la tecnología cambia; la pregunta permanece</span></div>
    </div>
  );
}
