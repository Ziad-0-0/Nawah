import Button from './Button'

function CTA() {
  return (
    <section className="border-t border-slate-200 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <div>
          <h2 className="text-xl font-semibold text-slate-950">Let&apos;s build something together</h2>
          <p className="mt-1 text-sm text-slate-600">This shared call-to-action is ready for future content.</p>
        </div>
        <Button type="button">Get in touch</Button>
      </div>
    </section>
  )
}

export default CTA
