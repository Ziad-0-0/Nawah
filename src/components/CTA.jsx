import Button from './Button'
function CTA() {
    return (
        <section className='bg-primary-700 px-6 py-14 text-center md:py-20'>
            <div className='mx-auto max-w-2xl'>
                <h2 className='text-[28px] font-bold text-white md:text-[40px]'>Let&apos;s Start your Project</h2>
                <p className='mt-3 text-sm text-white md:text-base'>Tell Us What you need and We will reply the same day</p>
                <Button to='/contact' className='mt-8 inline-block rounded-full bg-accent-500 px-6 py-2 text-sm font-semibold text-primary-700'>
                    Start a project
                </Button>
            </div>
        </section>

    )
}

export default CTA