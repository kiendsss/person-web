import { experiences } from '../data/experience'

export function Experience() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20" id="experience">
      <h2 className="text-3xl font-semibold text-white">Experience</h2>
      <div className="mt-8 space-y-5">
        {experiences.map((item) => (
          <article className="rounded-lg border border-white/10 bg-white/[0.03] p-6" key={item.company}>
            <div className="flex flex-col justify-between gap-2 md:flex-row">
              <div>
                <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                <a className="mt-1 inline-block text-cyan-200 hover:text-cyan-100" href={item.url}>
                  {item.company}
                </a>
              </div>
              <p className="text-sm text-neutral-400">{item.period}</p>
            </div>
            <p className="mt-4 text-neutral-300">{item.description}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-neutral-300">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span className="rounded-md bg-cyan-300/10 px-2.5 py-1 text-sm text-cyan-100" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
