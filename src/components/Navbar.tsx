import { useState } from 'react'

const scrollTo = (selector: string) => {
  const el = document.querySelector(selector)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

interface NavLink {
  href: string
  label: string
}

const NAV_LINKS: NavLink[] = [
  { href: '#about',     label: 'О себе'      },
  { href: '#skills',    label: 'Навыки'      },
  { href: '#education', label: 'Образование' },
  { href: '#contact',   label: 'Контакты'    },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar navbar-expand-lg navbar-custom fixed-top">
      <div className="container">
        <a className="navbar-brand-custom" href="#">
          мм0xFF<span style={{ color: '#00c8ff' }}>;</span>
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setOpen(prev => !prev)}
          aria-label="Меню"
        >
          <i className="bi bi-list text-white fs-4" />
        </button>

        <div className={`collapse navbar-collapse justify-content-end${open ? ' show' : ''}`}>
          <ul className="navbar-nav gap-3">
            {NAV_LINKS.map(link => (
              <li key={link.href} className="nav-item">
                <a
                  className="nav-link nav-link-custom"
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    setOpen(false)
                    scrollTo(link.href)
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
