import { NavLink } from 'react-router-dom'

const variants = {
  primary: 'bg-primary-500 text-white',
  outline: 'border border-primary-500 text-primary-500',
  gold: 'bg-accent-500 text-primary-700',
}

function Button({ to, variant = 'primary', children, ...props }) {
  const className = `inline-block rounded-full px-5 py-2 text-sm font-semibold ${variants[variant]}`

  if (to) {
    return (
      <NavLink to={to} className={className} {...props}>
        {children}
      </NavLink>
    )
  }

  return (
    <button type="button" className={className} {...props}>
      {children}
    </button>
  )
}

export default Button