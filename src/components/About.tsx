import { skillGroups } from '../data/skills'

export function About() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20" id="about">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <h2 className="text-3xl font-semibold text-white">About</h2>
        <div>
          <p className="max-w-3xl text-lg leading-8 text-neutral-300">
            I focus on turning ambiguous product ideas into reliable web interfaces.
            My work combines frontend engineering, interaction design, accessibility,
            and performance-minded implementation.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {skillGroups.map((group) => (
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4" key={group.name}>
                <h3 className="font-medium text-white">{group.name}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span className="rounded-md bg-white/10 px-2.5 py-1 text-sm text-neutral-200" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
