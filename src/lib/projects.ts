/* ============================================================
   Proyectos publicados  -  digitalcode.es/proyectos
   Solo el frente público de cada proyecto: nada de clientes,
   nada de trabajo interno, nada de credenciales.
   ============================================================ */

export type ProjectStatus = "publico" | "beta" | "privado";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  url?: string;
  linkLabel?: string;
  status: ProjectStatus;
  tags: string[];
  image?: string;
  /** Color de acento para las fichas sin captura */
  accent?: string;
  featured?: boolean;
}

export const statusLabel: Record<ProjectStatus, string> = {
  publico: "público",
  beta: "beta con PIN",
  privado: "acceso privado",
};

export const projects: Project[] = [
  {
    id: "paravel",
    name: "Paravel",
    tagline: "Protección infantil desde la conexión",
    description:
      "Empresa tecnológica española que filtra el contenido en fibra y móvil antes de que llegue a casa, con una línea de ayuda para familias. En preparación de pilotos con operadores.",
    url: "https://paravel.es",
    linkLabel: "paravel.es",
    status: "publico",
    tags: ["Producto", "Web", "DNS"],
    image: "/proyectos/paravel.jpg",
    accent: "#1f3a5f",
    featured: true,
  },
  {
    id: "paravel-kids-teen",
    name: "Paravel Kids y Teen",
    tagline: "Planes para familias, ordenados como un catálogo",
    description:
      "Dos aplicaciones con catálogo de actividades por ciudad: Kids (4 a 11 años) y Teen (12 a 18). Mapas, fichas con precio y edad, y listas propias. Beta cerrada con PIN de acceso.",
    url: "https://kids.paravel.es",
    linkLabel: "kids.paravel.es",
    status: "beta",
    tags: ["Producto", "React", "Mapas"],
    image: "/proyectos/paravel-kids.jpg",
    accent: "#0f3b4a",
    featured: true,
  },
  {
    id: "escudo-digital",
    name: "Escudo Digital",
    tagline: "Comprobar que la protección de casa funciona",
    description:
      "Verificación del filtrado DNS del hogar en menos de un minuto, con método en dos capas y guías para familias, colegios y parroquias.",
    url: "https://escudodigital.org",
    linkLabel: "escudodigital.org",
    status: "publico",
    tags: ["Producto", "Web", "Seguridad"],
    image: "/proyectos/sentinel.jpg",
    accent: "#123a3a",
    featured: true,
  },
  {
    id: "contaclic",
    name: "Contaclic",
    tagline: "Control financiero para empresas",
    description:
      "Plataforma de control externo: cuentas plurianuales, ratios, tesorería semanal, objetivos y cartera de empresas. El acceso es privado, con cuenta de Google.",
    url: "https://contaclic.vercel.app",
    linkLabel: "contaclic.vercel.app",
    status: "privado",
    tags: ["Producto", "Next.js", "Supabase"],
    accent: "#1b3f2f",
  },
  {
    id: "huellazero",
    name: "HuellaZero",
    tagline: "Recuperar el control de la huella digital",
    description:
      "Escanea el correo, localiza los servicios donde hay cuenta abierta y guía paso a paso para borrar los datos, con catálogo y checklist.",
    url: "https://huellazero.vercel.app",
    linkLabel: "huellazero.vercel.app",
    status: "publico",
    tags: ["Producto", "Privacidad", "Automatización"],
    image: "/proyectos/huellazero.jpg",
    accent: "#10361f",
  },
  {
    id: "enduro",
    name: "E-nduro Ebiketracks",
    tagline: "Rutas de MTB y enduro autoguiadas",
    description:
      "Rutas por GPS en Morella y Els Ports con tracks, desnivel, meteorología y alertas de presión. Pensada para salir sin depender de nadie.",
    url: "https://gpxtour.vercel.app",
    linkLabel: "gpxtour.vercel.app",
    status: "publico",
    tags: ["Producto", "GPS", "Next.js"],
    image: "/proyectos/enduro.jpg",
    accent: "#3a2a12",
  },
  {
    id: "laudeai",
    name: "LaudeAI Pro",
    tagline: "La Liturgia de las Horas, cada mañana",
    description:
      "Laudes completas con texto, modo guiado, audio, calendario litúrgico y lectio divina asistida. Diseñada para rezar sin fricción desde el móvil.",
    url: "https://laudeai-pro.vercel.app",
    linkLabel: "laudeai-pro.vercel.app",
    status: "publico",
    tags: ["Producto", "Next.js", "IA"],
    image: "/proyectos/laudeai.jpg",
    accent: "#3a3320",
  },
  {
    id: "encuesta",
    name: "Encuesta Paravel",
    tagline: "Opinión de las familias, con informe diario",
    description:
      "Formulario público con validación por correo, control de duplicados y un informe diario para leer los resultados sin hojas de cálculo.",
    url: "https://encuesta.paravel.es",
    linkLabel: "encuesta.paravel.es",
    status: "publico",
    tags: ["Utilidad", "Formularios", "Datos"],
    image: "/proyectos/encuesta.jpg",
    accent: "#2a2340",
  },
  {
    id: "ordenador",
    name: "Ordenador",
    tagline: "Escritorio y Descargas en orden",
    description:
      "Ordena los archivos de varios Macs por tipo y fecha de llegada, con reglas propias. Uso personal, acceso con PIN.",
    url: "https://dev.digitalcode.es",
    linkLabel: "dev.digitalcode.es",
    status: "privado",
    tags: ["Herramienta", "macOS", "Automatización"],
    accent: "#1d3b38",
  },
  {
    id: "podcast",
    name: "Podcast Pipeline",
    tagline: "Descarga, etiqueta y archiva podcasts",
    description:
      "Pipeline que sigue los programas suscritos, descarga los episodios nuevos y los deja ordenados y etiquetados. Acceso con contraseña.",
    url: "https://podcast-pipeline-drab.vercel.app",
    linkLabel: "podcast-pipeline-drab.vercel.app",
    status: "privado",
    tags: ["Herramienta", "Node", "Automatización"],
    accent: "#2a2340",
  },
  {
    id: "zbs",
    name: "ZBS Forcall",
    tagline: "Coordinación sanitaria rural",
    description:
      "Acceso por perfiles para el equipo de un centro de salud: medicina, enfermería, gestión y biometría, en castellano y valenciano.",
    url: "https://zbs-forcall.vercel.app",
    linkLabel: "zbs-forcall.vercel.app",
    status: "privado",
    tags: ["Cliente", "Web", "Roles"],
    accent: "#243a4d",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const gridProjects = projects.filter((p) => !p.featured);

export const projectStats = [
  { value: `${projects.length}`, label: "proyectos en producción" },
  {
    value: `${projects.filter((p) => p.status === "publico").length}`,
    label: "abiertos al público",
  },
  {
    value: `${projects.filter((p) => p.status !== "publico").length}`,
    label: "con acceso restringido",
  },
];
