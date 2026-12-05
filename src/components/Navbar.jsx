import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import  Button  from './Button'
import logo from '../assets/Rectangle.svg'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const linkClass = ({ isActive }) =>
  `select-none text-sm font-medium outline-none transition-colors ${isActive ? 'text-accent-500' : 'text-text-500'
  }`

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-background-500">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        <NavLink to="/">
          <img src={logo} alt="Nawah Soft" className="h-10" />
        </NavLink>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <Button
          to="/contact"
          className="hidden rounded-full bg-primary-500 px-5 py-2 text-sm font-semibold text-white md:inline-block"
        >
          Start a project
        </Button>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className="block h-0.5 w-6 bg-primary-500" />
          <span className="block h-0.5 w-6 bg-primary-500" />
          <span className="block h-0.5 w-6 bg-primary-500" />
        </button>
      </nav>

      {isOpen && (
        <div className="flex flex-col gap-4 px-6 pb-6 md:hidden">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Button
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="w-fit rounded-full bg-primary-500 px-5 py-2 text-sm font-semibold text-white"
          >
            Start a project
          </Button>
        </div>
      )}
    </header>
  )
}

export default Navbar