"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Footer } from "@/components/footer";
import { EASE_OUT } from "@/lib/motion";
import {
  featuredProjects,
  projects,
  gridProjects,
  projectStats,
  statusLabel,
  type Project,
  type ProjectStatus,
} from "@/lib/projects";

const chip: Record<ProjectStatus, string> = {
  publico: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  beta: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  privado: "border-zinc-600/60 bg-zinc-700/30 text-zinc-300",
};

function StatusChip({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] ${chip[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {statusLabel[status]}
    </span>
  );
}

function Panel({ project }: { project: Project }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(120% 100% at 20% 0%, ${project.accent ?? "#28303c"} 0%, #191d25 72%)`,
      }}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff14 1px, transparent 1px), linear-gradient(to bottom, #ffffff14 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="relative flex flex-col items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-[12px] border border-white/15 bg-white/[0.04] font-mono text-lg font-bold text-zinc-200">
          {project.name.charAt(0)}
        </span>
        <span className="text-lg font-semibold tracking-tight text-zinc-300">
          {project.name}
        </span>
      </div>
    </div>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
      <ul className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-[5px] bg-subtle px-2 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#9fb0c3]"
          >
            {tag}
          </li>
        ))}
      </ul>
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-zinc-400 transition-colors hover:text-orange-400"
        >
          {project.linkLabel} ↗
        </a>
      ) : null}
    </div>
  );
}

function FeaturedCard({
  project,
  large,
  index,
}: {
  project: Project;
  large?: boolean;
  index: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_OUT }}
      className={`group overflow-hidden rounded-[16px] border border-line bg-card transition-colors hover:border-orange-500/40 ${
        large ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""
      }`}
    >
      <div className={`relative overflow-hidden bg-deep ${large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[340px]" : "aspect-[16/10]"}`}>
        {project.image ? (
          <img
            src={project.image}
            alt={`Captura de ${project.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <Panel project={project} />
        )}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
          aria-hidden
        />
        <div className="absolute left-4 top-4">
          <StatusChip status={project.status} />
        </div>
      </div>
      <div className="flex flex-col p-6 sm:p-7">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-400">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-auto">
          <Meta project={project} />
        </div>
      </div>
    </motion.article>
  );
}

function GridCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07, ease: EASE_OUT }}
      className="group flex flex-col overflow-hidden rounded-[14px] border border-line bg-card transition-colors hover:border-orange-500/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-deep">
        {project.image ? (
          <img
            src={project.image}
            alt={`Captura de ${project.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <Panel project={project} />
        )}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
          aria-hidden
        />
        <div className="absolute left-3 top-3">
          <StatusChip status={project.status} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan-400">
          {project.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-auto">
          <Meta project={project} />
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsPage() {
  const reduce = useReducedMotion();
  const [first, ...restFeatured] = featuredProjects;

  return (
    <>
      <nav className="fixed top-0 z-50 w-full border-b border-line bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-base font-bold tracking-tight transition-colors hover:text-cyan-400"
          >
            ~/jistev<span className="text-cyan-400">_</span>
            <img src="/logo.png" alt="" aria-hidden className="h-5 w-5 shrink-0" />
          </Link>
          <div className="flex items-center gap-5 font-mono text-[13px]">
            <Link
              href="/"
              className="hidden text-zinc-400 transition-colors hover:text-white sm:inline"
            >
              inicio
            </Link>
            <span className="hidden h-4 w-px bg-line/60 sm:inline-block" aria-hidden />
            <a
              href="/#contacto"
              className="rounded-[8px] border border-line px-4 py-2 text-[13px] text-zinc-200 transition-colors hover:border-orange-500 hover:text-orange-400"
            >
              $ hablemos
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-20 pt-20 sm:pt-24">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse at 50% 0%, black 0%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 50% 0%, black 0%, transparent 75%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl">
            <motion.span
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="inline-block font-mono text-xs uppercase tracking-[1.5px] text-cyan-400"
            >
              {"//"} proyectos
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
              className="mt-4 max-w-3xl text-[clamp(2.4rem,5.4vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.02em]"
            >
              Lo que he construido.
              <br />
              <span className="text-zinc-400">Lo que está en producción.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted"
            >
              Cada proyecto de esta lista está desplegado y funcionando: producto
              propio, herramientas internas y trabajo para clientes. De cada uno
              enseño la parte pública; lo que es privado se queda privado.
            </motion.p>

            <motion.dl
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT }}
              className="mt-12 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-3"
            >
              {projectStats.map((stat) => (
                <div key={stat.label} className="bg-card px-5 py-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-3xl font-bold tracking-tight text-cyan-300">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>

            <motion.aside
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pointer-events-none absolute right-0 top-3 hidden w-52 lg:block"
              aria-hidden
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                índice
              </p>
              <ul className="mt-4 space-y-1.5 border-l border-line/70 pl-4">
                {projects.map((project, i) => (
                  <li
                    key={project.id}
                    className="flex items-baseline gap-3 font-mono text-[11px] text-zinc-500"
                  >
                    <span className="text-zinc-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{project.name}</span>
                  </li>
                ))}
              </ul>
            </motion.aside>
          </div>
        </section>

        {/* Destacados */}
        <section id="proyectos" className="border-t border-line px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12">
              <span className="font-mono text-xs uppercase tracking-[1.5px] text-cyan-400">
                {"//"} destacados
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-[34px]">
                Tres proyectos que enseñan el método.
              </h2>
              <span aria-hidden className="mt-5 block h-[2px] w-16 bg-orange-500" />
            </div>

            {first ? <FeaturedCard project={first} large index={0} /> : null}
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {restFeatured.map((project, i) => (
                <FeaturedCard key={project.id} project={project} index={i + 1} />
              ))}
            </div>
          </div>
        </section>

        {/* Rejilla */}
        <section className="border-t border-line px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-[1.5px] text-cyan-400">
                  {"//"} el resto del catálogo
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-[34px]">
                  Productos, herramientas y encargos.
                </h2>
              </div>
              <p className="max-w-sm font-mono text-xs leading-relaxed text-zinc-500">
                Los proyectos con acceso restringido se muestran sin enlace de
                entrada: son plataformas privadas o en beta cerrada.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gridProjects.map((project, i) => (
                <GridCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="border-t border-line px-6 py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                ¿Quieres ver alguno por dentro?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Hay más proyectos en marcha que todavía no son públicos: clientes,
                laboratorio e ideas en pruebas. Se enseñan en una conversación, no
                en una página.
              </p>
            </div>
            <a
              href="/#contacto"
              className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-orange-600 px-6 py-3.5 font-mono text-sm text-white transition-colors hover:bg-orange-700"
            >
              $ escribir
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
