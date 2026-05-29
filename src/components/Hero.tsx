import { profile } from '../data/profile'

export function Hero() {
  return (
    <section
      className="mx-auto grid min-h-[88vh] max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1.2fr_0.8fr]"
      id="top"
    >
      <div>
        <p className="mb-4 inline-flex rounded-md border border-cyan-300/30 px-3 py-1 text-sm text-cyan-200">
          {profile.availability}
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-white md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-5 text-2xl text-neutral-200 md:text-3xl">{profile.title}</p>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">{profile.summary}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            className="rounded-md bg-cyan-300 px-5 py-3 text-center text-sm font-semibold text-neutral-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-neutral-950"
            href="#projects"
          >
            View Projects
          </a>
          <a
            className="rounded-md border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-neutral-950"
            href={`mailto:${profile.email}`}
          >
            Contact Me
          </a>
        </div>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-neutral-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(34,211,238,0.42),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02))]" />
        <div className="absolute inset-x-8 bottom-8 rounded-md border border-white/10 bg-neutral-950/70 p-5 backdrop-blur">
          <p className="text-sm text-neutral-400">Location</p>
          <p className="mt-1 text-lg font-medium text-white">{profile.location}</p>
        </div>
      </div>
    </section>
  )
}
