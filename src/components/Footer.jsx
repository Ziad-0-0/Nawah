import logo from '../assets/Rectangle.svg'

function Footer() {
  return (
    <footer className="bg-background-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <img src={logo} alt="Nawah Soft" className="h-10" />
        <p className="text-xs text-text-500">
          © {new Date().getFullYear()} Nawah Soft
        </p>
      </div>
    </footer>
  )
}

export default Footer