import { portfolio } from '../data/portfolio'

export function Projects() {
  return (
    <section id="projects" className="bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-slate-900">Projects</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.projects.map((project) => (
            <article
              key={project.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{project.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs text-indigo-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-4 text-sm">
                <a href={project.github} className="text-indigo-600 hover:underline">
                  GitHub
                </a>
                {project.live !== '#' && (
                  <a href={project.live} className="text-indigo-600 hover:underline">
                    Live demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
