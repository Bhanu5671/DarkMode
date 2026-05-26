import React, { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ThemeContext } from '../Theme';

export default function Navbar() {

  const { theme, themeToggle } = useContext(ThemeContext);

  console.log(theme, themeToggle)

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/blog', label: 'Blog' },
  ]

  return (
    <header className="site-header">
      <div className="brand">DarkMode Studio</div>

      <nav className="site-nav">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="nav-link"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <button className="theme-toggle" aria-label="Toggle theme" onClick={themeToggle}>
        <span className="theme-icon">{theme === "dark" ? "☀️" : "🌙"}</span>
        <span>{theme === "dark" ? "Light" : "Dark"}</span>
      </button>
    </header>
  )
}
