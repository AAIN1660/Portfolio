import { portfolio } from '../data/portfolio'

export function Hero() {
  return (
    <section className="bg-slate-50 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium text-indigo-600">Hello, I am</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900 md:text-5xl">{portfolio.name}</h1>
        <p className="mt-2 text-xl text-slate-700">{portfolio.role}</p>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">{portfolio.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-white"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}
