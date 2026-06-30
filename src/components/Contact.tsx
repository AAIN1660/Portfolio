import { portfolio } from '../data/portfolio'

export function Contact() {
  return (
    <section id="contact" className="bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-slate-900">Contact</h2>
        <p className="mt-4 text-slate-600">
          Open to collaboration and feedback on my projects.
        </p>
        <a
          href={`mailto:${portfolio.email}`}
          className="mt-4 inline-block text-indigo-600 hover:underline"
        >
          {portfolio.email}
        </a>
      </div>
    </section>
  )
}
