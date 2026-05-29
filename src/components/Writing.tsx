import { writings } from '../data/writing'

export function Writing() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20" id="writing">
      <h2 className="text-3xl font-semibold text-white">Writing</h2>
      <div className="mt-8 divide-y divide-white/10 rounded-lg border border-white/10">
        {writings.map((item) => (
          <a
            className="block p-5 transition hover:bg-white/[0.04] focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-neutral-950"
            href={item.url}
            key={item.title}
          >
            <div className="flex flex-col justify-between gap-2 md:flex-row">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <span className="text-sm text-neutral-400">{item.date}</span>
            </div>
            <p className="mt-2 text-neutral-300">{item.summary}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
