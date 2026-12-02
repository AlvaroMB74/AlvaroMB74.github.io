/**
 * Catálogo central de proyectos — AM/LAB
 * Para añadir o editar un proyecto en el futuro, basta con modificar este archivo.
 *
 * En `docencia`, el campo `level` alimenta automáticamente los filtros por nivel/etapa.
 */

window.LAB_PROJECTS = {
  docencia: [
    {
      id: "taller-cianotipia",
      title: "Taller de Cianotipia Matemática",
      subtitle: "Arte solar, patrones geométricos y cimática interactiva",
      description:
        "Laboratorio visual para diseñar negativos de cianotipia a partir de patrones geométricos, interferencias ondulatorias y síntesis de audio. Incluye guía didáctica y presentación de aula.",
      url: "https://alvaromb74.github.io/taller-cianotipia/",
      level: "Talleres",
      tags: ["Arte + Mates", "PWA", "Cimática"],
      featured: true,
      visual: "cyanotype"
    },
    {
      id: "app-calculo-mental",
      title: "App Cálculo Mental",
      subtitle: "Entrenamiento progresivo para Secundaria",
      description:
        "Entorno gamificado con niveles adaptativos, guardado instantáneo y teclado táctil pensado para trabajar agilidad numérica tanto en aula como en casa.",
      url: "https://alvaromb74.github.io/app-calculo-mental/",
      level: "ESO",
      tags: ["Secundaria", "Agilidad Numérica", "Gamificación"],
      visual: "mental"
    },
    {
      id: "app-fracciones-1eso",
      title: "App Fracciones",
      subtitle: "Aventura interactiva de equivalencias y cortes (1º ESO)",
      description:
        "Mundos temáticos, efectos visuales y sonido para dominar fracciones equivalentes, cortes visuales y simplificación jugando desde el primer minuto.",
      url: "https://alvaromb74.github.io/app-fracciones-1eso/",
      level: "1º ESO",
      tags: ["1º ESO", "Fracciones", "Juego Web"],
      visual: "fractions"
    },
    {
      id: "demostracion-formula-cuadratica",
      title: "Demostración Fórmula Cuadrática",
      subtitle: "Deducción geométrica y algebraica paso a paso",
      description:
        "Recorrido visual e interactivo para deducir la fórmula general completando el cuadrado, con presentación paso a paso y guía completa imprimible.",
      url: "https://alvaromb74.github.io/demostracion-formula-cuadratica/",
      level: "3º ESO",
      tags: ["Álgebra", "Demostración", "Imprimible"],
      visual: "quadratic"
    },
    {
      id: "simulador-nominas",
      title: "Simulador de Nóminas y Flujo Financiero",
      subtitle: "Salario bruto, IRPF, Seguridad Social y neto (3º ESO)",
      description:
        "Laboratorio interactivo de Cultura Financiera para entender de forma visual cómo se calcula una nómina en España, el impacto del IRPF y las cotizaciones sociales.",
      url: "https://alvaromb74.github.io/simulador-nominas/",
      level: ["3º ESO", "Cultura Financiera"],
      tags: ["IRPF / SS", "Simulador"],
      visual: "finance"
    },
    {
      id: "geometria-neae",
      title: "Geometría NEAE",
      subtitle: "Actividades manipulativas con los conceptos básicos",
      description:
        "Colección de micro-actividades visuales y guiadas en HTML/JS puro para trabajar ángulos, áreas, medidas y formas geométricas de manera accesible y manipulativa.",
      url: "https://alvaromb74.github.io/geometria-neae/",
      level: "1º ESO",
      tags: ["NEAE", "Geometría", "Manipulativo"],
      visual: "geometry"
    }
  ],

  general: [
    {
      id: "cursos-ia",
      index: "01",
      title: "Cursos de Inteligencia Artificial",
      kicker: "Formación y divulgación para adultos",
      description:
        "Colección viva de presentaciones interactivas, casos de éxito y comparativas prácticas para entender y aplicar la IA generativa en productividad y formación continua.",
      url: "https://alvaromb74.github.io/Cursos-IA/",
      metrics: ["IA Generativa", "Presentaciones", "Divulgación"],
      visual: "neural"
    },
    {
      id: "analisis-elecciones",
      index: "02",
      title: "Análisis de Elecciones Españolas 2026",
      kicker: "Simulador y observatorio electoral",
      description:
        "Comparador interactivo de modelos electorales, matriz visual de propuestas, observatorio de resultados y juego electoral para comprender cómo distintas fórmulas transforman votos en escaños.",
      url: "https://alvaromb74.github.io/Analisis_Elecciones/",
      metrics: ["Comparador", "Juego Electoral", "Observatorio"],
      visual: "elections"
    },
    {
      id: "cuentas-publicas",
      index: "03",
      title: "Cuentas Públicas de España",
      kicker: "Explorador didáctico SEC-2010 · Eurostat e IGAE",
      description:
        "Visualización interactiva de ingresos y gastos públicos consolidados mediante diagramas Sankey, treemaps, evolución histórica y un glosario pedagógico de 93 fichas.",
      url: "https://alvaromb74.github.io/analisis-cuentas-publicas-espana/",
      metrics: ["Diagramas Sankey", "Eurostat / IGAE", "93 fichas SEC-2010"],
      visual: "accounts"
    },
    {
      id: "elecciones-galicia",
      index: "04",
      title: "Histórico de Elecciones en Galicia",
      kicker: "Serie histórica y simulador institucional",
      description:
        "Recorrido interactivo por la evolución electoral gallega con herramienta de simulación para explorar escenarios parlamentarios y cambios de tendencia a lo largo de las décadas.",
      url: "https://alvaromb74.github.io/historico-elecciones-galicia/",
      metrics: ["Serie Histórica", "Simulador", "Galicia"],
      visual: "galicia"
    }
  ],

  herramientas: [
    {
      id: "pdf-studio",
      badge: "100% Local · Privacidad total",
      title: "PDF Studio Local",
      subtitle: "Une, divide, reordena y edita archivos PDF directamente en tu navegador.",
      description:
        "Pensado para resolver tareas cotidianas con documentos PDF en segundos, sin subir ningún archivo a la nube, sin registros y sin marcas de agua. Todo el procesamiento ocurre en tu propio equipo.",
      url: "https://alvaromb74.github.io/pdf-studio/",
      highlights: [
        "Procesamiento 100% en el navegador (tus PDFs nunca salen de tu PC)",
        "Unir varios documentos, extraer páginas concretas y rotar o reordenar visualmente",
        "Interfaz rápida, gratuita y sin límites artificiales de uso"
      ]
    }
  ]
};
