function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <p className="font-semibold text-white">Nawah Software Development</p>
        <p className="mt-2 text-sm">Frontend and backend solutions built by our team of three developers.</p>
        <p className="mt-6 text-xs text-slate-400">© {new Date().getFullYear()} Nawah. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
