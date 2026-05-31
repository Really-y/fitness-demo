'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#membership', label: 'Üzvlüklər' },
    { href: '#trainers', label: 'Məşqçilər' },
    { href: '#facilities', label: 'İmkanlar' },
    { href: '#schedule', label: 'Cədvəl' },
  ]

  const handleClick = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 py-[18px] transition-all duration-300 ${
        scrolled ? 'bg-titan-black/92 backdrop-blur-xl py-3 border-b border-white/5' : ''
      }`}
    >
      <div className="container-page flex items-center justify-between">
        <a href="#hero" className="font-oswald text-[1.8rem] tracking-wider whitespace-nowrap" onClick={(e) => handleClick(e, '#hero')}>
          TITAN<span className="text-titan-cyan">GYM</span>
        </a>

        <ul
          className={`${
            open ? 'flex' : 'hidden'
          } md:flex fixed md:static top-0 left-0 w-full h-screen md:h-auto bg-titan-black/98 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none flex-col md:flex-row items-center justify-center md:justify-end gap-8 md:gap-8 text-lg md:text-sm font-medium list-none`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-white/70 hover:text-titan-cyan transition-colors duration-300"
                onClick={(e) => handleClick(e, l.href)}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#trial"
              className="px-6 py-2.5 rounded-full bg-titan-cyan text-titan-black font-bold uppercase text-[0.82rem] tracking-wide"
              onClick={(e) => handleClick(e, '#trial')}
            >
              Pulsuz Cəhd Et
            </a>
          </li>
        </ul>

        <button
          className="md:hidden bg-transparent border-none text-white text-2xl cursor-pointer z-[60]"
          onClick={() => setOpen(!open)}
          aria-label="Menyu"
        >
          <i className={`fas ${open ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
    </nav>
  )
}
