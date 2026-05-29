import { profile } from '../data/profile'

export function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20" id="contact">
      <div className="rounded-lg border border-white/10 bg-white/[0.04] p-8 md:p-10">
        <h2 className="text-3xl font-semibold text-white">Contact</h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-neutral-300">
          For product work, frontend engineering, design systems, or selected
          collaboration opportunities, email me directly or connect through the links below.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            className="rounded-md bg-cyan-300 px-5 py-3 text-center text-sm font-semibold text-neutral-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-neutral-950"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
          {profile.socialLinks.map((link) => (
            <a
              className="rounded-md border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-neutral-950"
              href={link.url}
              key={link.label}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
