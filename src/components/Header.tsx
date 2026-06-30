import { portfolio } from '../data/portfolio'

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <a href="#" className="text-lg font-semibold text-slate-900">
          {portfolio.name}
        </a>
        <nav className="flex gap-6 text-sm text-slate-600">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-indigo-600">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
