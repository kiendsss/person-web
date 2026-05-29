import { projects } from '../data/projects'

export function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20" id="projects">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-semibold text-white">Projects</h2>
          <p className="mt-3 max-w-2xl text-neutral-300">
            Selected work with context, responsibilities, technology choices, and outcomes.
          </p>
        </div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <article
              className="group rounded-lg border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.06] focus-within:border-cyan-300/40"
              key={project.slug}
            >
              <div className="aspect-video rounded-md border border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.28),rgba(255,255,255,0.04))]" />
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-cyan-200">{project.type}</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">{project.title}</h3>
                </div>
                <span className="text-sm text-neutral-400">{project.year}</span>
              </div>
              <p className="mt-4 text-neutral-300">{project.summary}</p>
              <p className="mt-3 text-sm text-neutral-400">{project.role}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-sm text-neutral-200" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-4">
                <a className="text-sm font-medium text-cyan-200 hover:text-cyan-100" href={project.demoUrl}>
                  Demo
                </a>
                {project.sourceUrl ? (
                  <a className="text-sm font-medium text-cyan-200 hover:text-cyan-100" href={project.sourceUrl}>
                    Source
                  </a>
                ) : null}
              </div>
            </article>
          ))}
      </div>
    </section>
  )
}
