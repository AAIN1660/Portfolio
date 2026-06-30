import { portfolio } from '../data/portfolio'

export function About() {
  return (
    <section id="about" className="px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-slate-900">About</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{portfolio.bio}</p>
      </div>
    </section>
  )
}
