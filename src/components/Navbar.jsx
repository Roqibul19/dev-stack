import { useState } from 'react'
import Logo from './Logo'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')

  const handleClick = (label) => {
    setActive(label)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-3">
        {/* Left: hamburger on small screens */}
        <button
          type="button"
          className="lg:hidden p-2 -ml-2 rounded-md hover:bg-slate-100"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M1 1h18M1 8h18M1 15h18" />
            </svg>
          )}
        </button>

        {/* Brand */}
        <div className="flex-1 flex justify-center lg:flex-none lg:justify-start">
          <Logo />
        </div>

        {/* Center links (desktop) */}
        <ul className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => handleClick(link.label)}
                className={`text-[15px] transition-colors ${
                  active === link.label ? 'text-brand font-medium' : 'text-slate-600 hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: auth buttons */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button type="button" className="text-sm sm:text-[15px] text-slate-700 hover:text-ink">
            Sign In
          </button>
          <button
            type="button"
            className="bg-brand-gradient text-white text-sm sm:text-[15px] font-medium px-4 sm:px-5 py-2 sm:py-2.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <ul className="lg:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1 shadow-sm">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => handleClick(link.label)}
                className={`block px-3 py-2 rounded-md ${
                  active === link.label ? 'text-brand bg-pink-50 font-medium' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Navbar
