import ServiceRow from '../components/ServiceRow'
import CTA from '../components/CTA'
import devImg from '../assets/images/WhatsApp Image 2026-12-05 at 19.59.12.jpeg'
import uiuxImg from '../assets/images/Screenshot 2026-12-05 194729.png'
import launchImg from '../assets/images/WhatsApp Image 2026-12-05 at 19.59.13.jpeg'

const services = [
  {
    title: 'Website Development',
    text: 'Fast, clean websites built around your business and your customers.',
    points: ['Custom layouts', 'Mobile-first design', 'Clear content structure'],
    image: devImg,
    badge: true,
  },
  {
    title: 'UI/UX design',
    text: 'Clear interfaces and easy experiences for web and mobile apps.',
    points: ['User flows', 'Wireframes and prototypes', 'Design systems'],
    image: uiuxImg,
  },
  {
    title: 'From idea to launch',
    text: 'We take the design all the way to a working, polished site.',
    points: ['Build and testing', 'Launch support', 'Simple updates after launch'],
    image: launchImg,
    badge: true,
  },
]

function Services() {
  return (
    <>
      <section className="bg-background-500 px-6 py-12 text-center md:py-20">
        <h1 className="text-[34px] font-bold text-primary-500 md:text-[64px]">
          Our services
        </h1>
        <div className="mx-auto mt-3 h-1 w-48 rounded-full bg-linear-to-r from-secondary-500 to-accent-500" />
        <p className="mt-6 text-sm text-primary-500">
          Websites and UI/UX design, from the first idea to launch day.
        </p>
      </section>

      <section className="bg-background-500 px-6 pb-12 md:pb-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 md:gap-24">
          {services.map((service, index) => (
            <ServiceRow key={service.title} {...service} reverse={index % 2 === 1} />
          ))}
        </div>
      </section>

      <CTA />
    </>
  )
}

export default Services