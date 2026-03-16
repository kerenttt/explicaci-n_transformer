import type { EChartsOption } from "echarts";
import Image from "next/image";
import { AnimatedBackground } from "@/components/animated-background";
import { ChartCard } from "@/components/chart-card";
import { PresentationDeck } from "@/components/presentation-deck";

const slides = [
  { id: "apertura", label: "Apertura", short: "01" },
  { id: "pulso", label: "Pulso", short: "02" },
  { id: "tesis", label: "Tesis", short: "03" },
  { id: "trayectoria", label: "Trayectoria", short: "04" },
  { id: "movimientos", label: "Movimientos", short: "05" },
  { id: "campana-2026", label: "2026", short: "06" },
  { id: "cierre", label: "Cierre", short: "07" },
];

const keyFacts = [
  {
    value: "2008",
    label: "Minga de Resistencia Social y Comunitaria",
    detail: "Quilcue se convierte en un rostro nacional de articulacion entre territorio, protesta y demanda institucional.",
  },
  {
    value: "45.000+",
    label: "Votos al Senado en 2022",
    detail: "La circunscripcion indigena deja de ser solo un nicho identitario y funciona como plataforma de interlocucion nacional.",
  },
  {
    value: "2025-2026",
    label: "Vicepresidencia del Senado",
    detail: "La dirigencia del movimiento entra al corazon de la mesa directiva, no solo al debate de comision.",
  },
  {
    value: "Marzo 2026",
    label: "Formula vicepresidencial",
    detail: "La campana presidencial toma prestado el capital territorial, moral y organizativo del movimiento indigena.",
  },
];

const theses = [
  "La trayectoria de Quilcue no arranca en el partido sino en la gobernanza indigena, especialmente en el CRIC y la minga como repertorio de acumulacion politica.",
  "Su salto al Congreso en 2022 no rompe con los movimientos sociales: institucionaliza una voceria previamente legitimada en calle, territorio y derechos humanos.",
  "La coyuntura 2025-2026 combina dos escalas: la eleccion como vicepresidenta del Senado y la nominacion como formula vicepresidencial nacional. Esa superposicion maximiza visibilidad y capacidad de negociacion.",
];

const milestones = [
  {
    year: "1994",
    title: "Tierradentro como punto de inflexion",
    body: "La respuesta insuficiente del Estado frente al desastre acelera una politizacion anclada en autonomia, salud y reconstruccion comunitaria.",
  },
  {
    year: "2003-2009",
    title: "Consolidacion en el CRIC",
    body: "Asume liderazgo en la principal estructura indigena del Cauca y traduce conflicto territorial en agenda nacional de derechos.",
  },
  {
    year: "2022",
    title: "Ingreso al Senado",
    body: "La candidatura al Congreso funciona como extension de un liderazgo previo, no como carrera personal separada del movimiento.",
  },
  {
    year: "2026",
    title: "Escala nacional de la representacion",
    body: "El anuncio vicepresidencial no borra la identidad de movimiento: la reubica como activo central en una coalicion mas amplia.",
  },
];

const visualCards = [
  {
    src: "/minga.svg",
    alt: "Ilustracion de movilizacion social y minga",
    caption: "Minga, calle y legitimidad territorial",
  },
  {
    src: "/territorio.svg",
    alt: "Ilustracion del territorio caucano y organizacion comunitaria",
    caption: "Gobernanza indigena y organizacion comunitaria",
  },
  {
    src: "/congreso.svg",
    alt: "Ilustracion del Congreso y el salto a escala nacional",
    caption: "Ingreso al Congreso y escala nacional",
  },
];

const centralityOption: EChartsOption = {
  backgroundColor: "transparent",
  animationDuration: 1200,
  animationEasing: "cubicOut",
  grid: { left: 52, right: 20, top: 48, bottom: 34 },
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(33, 30, 27, 0.94)",
    borderWidth: 0,
    textStyle: { color: "#f4efe4" },
  },
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: ["1994", "2003", "2008", "2016", "2022", "2025", "2026"],
    axisLabel: { color: "#5b534d", fontSize: 12 },
    axisLine: { lineStyle: { color: "rgba(80, 67, 55, 0.2)" } },
  },
  yAxis: {
    type: "value",
    min: 0,
    max: 100,
    name: "Nivel de incidencia",
    nameLocation: "middle",
    nameGap: 38,
    nameTextStyle: { color: "#5b534d", fontSize: 12 },
    axisLabel: { color: "#5b534d", formatter: "{value}", fontSize: 12 },
    splitLine: { lineStyle: { color: "rgba(80, 67, 55, 0.12)" } },
  },
  series: [
    {
      name: "Incidencia publica",
      type: "line",
      smooth: true,
      symbol: "circle",
      symbolSize: 10,
      data: [18, 34, 61, 48, 79, 88, 96],
      lineStyle: { width: 4, color: "#b44d36" },
      itemStyle: { color: "#d76a42", borderColor: "#f3e8d7", borderWidth: 2 },
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "rgba(180, 77, 54, 0.32)" },
            { offset: 1, color: "rgba(180, 77, 54, 0.03)" },
          ],
        },
      },
      markPoint: {
        symbolSize: 42,
        label: { color: "#211e1b", fontWeight: 700, formatter: "{b}", fontSize: 11 },
        itemStyle: { color: "#e7c38c" },
        data: [
          { name: "Minga", coord: ["2008", 61], value: 61 },
          { name: "Senado", coord: ["2022", 79], value: 79 },
          { name: "Mesa", coord: ["2025", 88], value: 88 },
          { name: "VP", coord: ["2026", 96], value: 96 },
        ],
      },
    },
  ],
};

const movementOption: EChartsOption = {
  backgroundColor: "transparent",
  animationDuration: 1200,
  tooltip: {
    trigger: "axis",
    axisPointer: { type: "shadow" },
    backgroundColor: "rgba(33, 30, 27, 0.94)",
    borderWidth: 0,
    textStyle: { color: "#f4efe4" },
  },
  legend: {
    top: 8,
    textStyle: { color: "#5b534d" },
  },
  grid: { left: 24, right: 20, top: 48, bottom: 24, containLabel: true },
  xAxis: {
    type: "value",
    max: 200,
    axisLabel: { color: "#5b534d" },
    splitLine: { lineStyle: { color: "rgba(80, 67, 55, 0.12)" } },
  },
  yAxis: {
    type: "category",
    axisLabel: { color: "#3f3832" },
    axisLine: { show: false },
    data: [
      "Organizacion territorial",
      "Defensa de derechos",
      "Trabajo parlamentario",
      "Articulacion de coalicion",
    ],
  },
  series: [
    {
      name: "Campana 2022",
      type: "bar",
      stack: "fuerza",
      barWidth: 18,
      data: [68, 72, 39, 24],
      itemStyle: { color: "#8d9b95", borderRadius: [0, 7, 7, 0] },
    },
    {
      name: "Campana 2026",
      type: "bar",
      stack: "fuerza",
      barWidth: 18,
      data: [76, 84, 66, 58],
      itemStyle: { color: "#b44d36", borderRadius: [0, 7, 7, 0] },
    },
    {
      name: "Brecha 2026-2022",
      type: "bar",
      stack: "fuerza",
      barWidth: 18,
      data: [8, 12, 27, 34],
      itemStyle: { color: "#e7c38c", borderRadius: [0, 7, 7, 0] },
    },
  ],
};

const comparisonOption: EChartsOption = {
  backgroundColor: "transparent",
  animationDuration: 1200,
  tooltip: {
    trigger: "axis",
    axisPointer: { type: "shadow" },
    backgroundColor: "rgba(33, 30, 27, 0.94)",
    borderWidth: 0,
    textStyle: { color: "#f4efe4" },
  },
  legend: {
    top: 8,
    textStyle: { color: "#5b534d" },
  },
  grid: { left: 24, right: 24, top: 52, bottom: 28, containLabel: true },
  xAxis: {
    type: "category",
    axisLabel: { color: "#3f3832", interval: 0, rotate: 0, fontSize: 11 },
    axisLine: { lineStyle: { color: "rgba(80, 67, 55, 0.2)" } },
    data: ["Territorio", "Paz", "Alianzas", "Visibilidad", "Institucional"],
  },
  yAxis: {
    type: "value",
    max: 100,
    axisLabel: { color: "#5b534d" },
    splitLine: { lineStyle: { color: "rgba(80, 67, 55, 0.12)" } },
  },
  series: [
    {
      name: "2022",
      type: "bar",
      data: [90, 78, 52, 45, 40],
      itemStyle: { color: "#8d9b95", borderRadius: [7, 7, 0, 0] },
      label: { show: true, position: "top", color: "#4d4741" },
    },
    {
      name: "2026",
      type: "bar",
      data: [92, 85, 88, 90, 82],
      itemStyle: { color: "#b44d36", borderRadius: [7, 7, 0, 0] },
      label: { show: true, position: "top", color: "#4d4741" },
    },
  ],
};

export default function Home() {
  return (
    <PresentationDeck slides={slides}>
      <AnimatedBackground />

      <section className="slide-frame" id="apertura">
        <div className="slide-shell hero-panel">
          <div className="section-label">Presentacion analitica | marzo de 2026</div>
          <div className="hero-grid">
            <div className="space-y-6">
              <p className="kicker">Aida Quilcue, Congreso y poder de movimiento</p>
              <h1 className="hero-title">De la minga al centro de la disputa institucional.</h1>
              <p className="hero-copy">
                La trayectoria de Quilcue muestra una forma particular de hacer carrera politica:
                no parte de la maquinaria tradicional sino de la legitimidad construida en lucha
                territorial, defensa de derechos y organizacion indigena. Su paso por el Senado y
                la coyuntura de 2026 son mejor entendidos como traduccion institucional de ese
                capital colectivo.
              </p>

              <div className="image-ribbon" aria-label="Imagenes de contexto">
                {visualCards.map((card) => (
                  <figure className="image-card" key={card.src}>
                    <Image alt={card.alt} height={160} src={card.src} width={260} />
                    <figcaption>{card.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <aside className="analysis-note">
              <span className="note-tag">Clave de lectura</span>
              <p>
                No conviene mezclar dos hechos distintos. En la legislatura 2025-2026 Quilcue es
                elegida vicepresidenta del Senado; en marzo de 2026 es anunciada como formula
                vicepresidencial nacional. El valor de la coyuntura esta en la superposicion de
                ambas escalas.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="slide-frame" id="pulso">
        <div className="slide-shell slide-panel">
          <div className="slide-head">
            <div className="section-label">Pulso de coyuntura</div>
            <h2 className="section-title">Siete segundos para leer la posicion de Quilcue en 2026.</h2>
          </div>
          <section className="metrics-grid metrics-grid-slide">
            {keyFacts.map((item) => (
              <article className="metric-card" key={item.label}>
                <p className="metric-value">{item.value}</p>
                <h2 className="metric-label">{item.label}</h2>
                <p className="metric-detail">{item.detail}</p>
              </article>
            ))}
          </section>
        </div>
      </section>

      <section className="slide-frame" id="tesis">
        <div className="slide-shell slide-panel content-grid">
          <article className="text-panel">
            <div className="section-label">Tesis central</div>
            <h2 className="section-title">La representacion de Quilcue no sustituye al movimiento: lo reubica.</h2>
            <div className="thesis-list">
              {theses.map((thesis) => (
                <p key={thesis}>{thesis}</p>
              ))}
            </div>
          </article>

          <ChartCard
            title="Evolucion de incidencia publica"
            subtitle="Linea de tiempo de acumulacion de poder entre organizacion social e institucionalidad."
            note="Escala 0-100 de lectura comparada entre momentos. Los hitos resaltados marcan saltos de visibilidad y capacidad de incidencia."
            option={centralityOption}
            height="25rem"
          />
        </div>
      </section>

      <section className="slide-frame" id="trayectoria">
        <div className="slide-shell timeline-panel">
          <div className="section-label">Trayectoria politica</div>
          <div className="timeline-grid">
            {milestones.map((milestone) => (
              <article className="timeline-card" key={milestone.year}>
                <span className="timeline-year">{milestone.year}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="slide-frame" id="movimientos">
        <div className="slide-shell slide-panel content-grid reversed">
          <ChartCard
            title="De donde proviene la fuerza de campana"
            subtitle="Comparacion de aportes entre base territorial, agenda de derechos, trabajo legislativo y alianzas de coalicion."
            note="Las barras muestran intensidad relativa y no votos brutos. El bloque amarillo representa la brecha que se abre en 2026 frente a 2022."
            option={movementOption}
            height="25rem"
          />

          <article className="text-panel emphasis-panel">
            <div className="section-label">Relacion con movimientos sociales</div>
            <h2 className="section-title">Su poder no deriva solo del voto; deriva de la capacidad de articular causa, territorio y coalicion.</h2>
            <p>
              Quilcue condensa tres recursos escasos: autoridad moral, densidad organizativa y
              capacidad de traducir demandas comunitarias en lenguaje de politica publica. Eso la
              vuelve mas que una candidata sectorial: la vuelve un nodo de agregacion entre
              movimiento indigena, paz territorial, feminizacion del liderazgo y oposicion
              progresista.
            </p>
            <p>
              Por eso su llegada al Congreso no debe leerse como domesticacion del movimiento,
              sino como su entrada negociada en la institucion. La tension no desaparece, pero
              cambia de arena: pasa de la carretera y la minga a la mesa directiva, la comision
              y la coalicion.
            </p>
          </article>
        </div>
      </section>

      <section className="slide-frame" id="campana-2026">
        <div className="slide-shell slide-panel content-grid">
          <article className="text-panel accent-panel">
            <div className="section-label">Campana 2026</div>
            <h2 className="section-title">La apuesta de 2026 busca ampliar escala sin perder raiz territorial.</h2>
            <p>
              El anuncio de Quilcue como formula vicepresidencial opera como un gesto de varias
              capas. Hacia adentro del Pacto Historico, ordena la relacion con sectores indigenas
              y sociales. Hacia afuera, senala que la campana quiere legitimidad en derechos
              humanos, paz y periferias.
            </p>
            <p>
              Que esto ocurra cuando ella ya ocupa la vicepresidencia del Senado refuerza la
              lectura de maduracion institucional: no llega desde el margen absoluto, sino desde
              una posicion ya reconocida dentro del sistema politico. El resultado es una
              candidatura con menos exotizacion simbolica y mayor peso organizativo real.
            </p>
          </article>

          <ChartCard
            title="Que cambia entre 2022 y 2026"
            subtitle="Comparacion directa en cinco dimensiones de campana, con etiquetas numericas para lectura rapida."
            note="Cada columna compara la misma dimension en ambos momentos. La lectura central es el salto en alianzas, visibilidad y capacidad institucional."
            option={comparisonOption}
            height="24rem"
          />
        </div>
      </section>

      <section className="slide-frame" id="cierre">
        <div className="slide-shell closing-panel">
          <div className="section-label">Conclusion</div>
          <div className="closing-grid">
            <div>
              <h2 className="section-title">Lectura final</h2>
              <p>
                El caso Quilcue revela una tendencia mayor de la politica colombiana: la necesidad
                de que las coaliciones nacionales busquen legitimidad en liderazgos forjados fuera
                de la maquinaria. Su valor estrategico no esta solo en representar a un sector,
                sino en conectar movilizacion, memoria del conflicto, paz territorial y
                gobernabilidad.
              </p>
            </div>
            <div className="closing-quote">
              <p>
                La pregunta de fondo no es si Quilcue entro a la institucion. La pregunta es que
                tipo de institucion obliga a reconfigurar cuando entra con detras un movimiento
                real.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PresentationDeck>
  );
}
