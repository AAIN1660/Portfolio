import { portfolio } from '../data/portfolio'

export function Skills() {
  return (
    <section id="skills" className="px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-slate-900">Skills</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {portfolio.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
