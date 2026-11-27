import { useState } from 'react'
import { navItems } from '../data.js'

export default function Navbar({ active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const dark = theme === 'dark'

  return (
    <header className="nav">
      <nav className="container nav-inner" aria-label="Main navigation">
        <a href="#home" className="logo">Somalingam<span>.</span></a>

        <ul className={`nav-links ${open ? 'open' : ''}`} id="navLinks">
          {navItems.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title="Toggle theme"
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="navLinks"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>
    </header>
  )
}
