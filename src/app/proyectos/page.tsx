import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects-page";

export const metadata: Metadata = {
  title: "Proyectos | jistev",
  description:
    "Proyectos en producción: Paravel, Paravel Kids y Teen, Escudo Digital, Contaclic, HuellaZero, LaudeAI y más. Producto propio, herramientas y encargos, desplegados y funcionando.",
  openGraph: {
    title: "Proyectos | jistev",
    description:
      "Proyectos en producción: producto propio, herramientas internas y encargos para clientes.",
    url: "https://digitalcode.es/proyectos",
    siteName: "jistev.dev",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Proyectos | jistev",
    description:
      "Proyectos en producción: producto propio, herramientas internas y encargos para clientes.",
  },
  alternates: { canonical: "https://digitalcode.es/proyectos" },
};

export default function Page() {
  return <ProjectsPage />;
}
