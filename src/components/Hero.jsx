
import Button from './Button'

function Hero() {
    return (
        <section className="bg-background-500 px-6 py-20 text-center">
            <div className="mx-auto max-w-3xl">
                <h1 className="text-[34px] font-bold leading-tight text-primary-500 md:text-[64px]">
                    We design and build
                    <br />
                    websites people love
                </h1>
                <div className="mx-auto mt-3 h-1 w-48 rounded-full bg-linear-to-r from-secondary-500 to-accent-500" />

                <p className="mt-6 text-sm text-primary-500">
                    Websites and UI/UX design for businesses across the Gulf.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button to="/contact">Start a project</Button>
                        <Button to="/services" variant="outline">
                            Our services
                        </Button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero