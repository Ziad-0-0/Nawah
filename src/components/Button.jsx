function Button({ children = 'Button', type = 'button', className = '', ...props }) {
  return (
    <button
      type={type}
      className={`rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
