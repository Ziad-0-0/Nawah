import aboutImg from '../assets/images/WhatsApp Image 2026-12-04 at 14.20.33.jpeg'

function AboutUs() {
    return (
        <section className="bg-white px-6 py-12 md:py-20">
            <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
                <div>
                    <h2 className="text-[28px] font-bold text-primary-500 md:text-[40px]">
                        About us
                    </h2>
                    <p className="mt-4 max-w-md text-base text-text-500 md:text-lg">
                        Nawah Soft is a small team that designs and builds websites and
                        UI/UX experiences. We keep ideas simple and make them clear,
                        modern and easy to use.
                    </p>
                </div>

                <img
                    src={aboutImg}
                    alt=""
                    className="w-full max-w-md justify-self-center md:justify-self-end"
                />
            </div>
        </section>
    )
}

export default AboutUs