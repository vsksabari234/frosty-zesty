import { motion, MotionConfig } from 'framer-motion'
import { shop, flavours, specials, gallery } from './data'

const wa = msg => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(msg)}`
const btn = 'inline-block rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5'
const links = [['Flavours', 'flavours'], ['Menu', 'menu'], ['Story', 'story'], ['Visit', 'visit']]
const Nav = () => <nav className="flex gap-4 text-sm">{links.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>

// Shows a soft colour block until the photo is added
const Photo = ({ src, alt, className = '' }) => (
  <div className={`overflow-hidden bg-gradient-to-br from-blush to-sun ${className}`}>
    <img src={src} alt={alt} loading="lazy" onError={e => (e.currentTarget.style.display = 'none')}
      className="h-full w-full object-cover transition duration-500 hover:scale-105" />
  </div>
)
const Section = ({ id, title, className = '', children }) => (
  <section id={id} className={`px-5 py-20 md:px-12 ${className}`}>
    <div className="mx-auto max-w-6xl"><h2 className="mb-10 text-4xl md:text-6xl">{title}</h2>{children}</div>
  </section>
)

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 bg-cream/95 px-5 py-4 md:px-12">
        <a href="#top" className="font-serif text-2xl font-bold text-blue">Frosty Zesty</a><Nav />
      </header>
      <main id="top">
        <section className="grid min-h-[90svh] md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="flex flex-col justify-center px-5 py-16 md:px-12">
            <h1 className="text-5xl md:text-7xl">A Little Scoop of Happiness.</h1>
            <p className="my-6 max-w-md text-lg">Discover the joy of handcrafted flavours, delightful desserts and unforgettable moments.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#menu" className={`${btn} bg-pink text-white`}>Explore Our Menu</a>
              <a href="#story" className={`${btn} border border-choco`}>Discover Our Story</a>
            </div>
          </motion.div>
          <div className="relative">
            <Photo src="/images/hero.jpg" alt="Ice cream dessert close-up" className="h-full min-h-96" />
            <motion.span aria-hidden animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 4 }}
              className="absolute left-6 top-6 text-5xl">🍓</motion.span>
          </div>
        </section>

        <Section id="flavours" title="Signature flavours">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {flavours.map(f => <article key={f.name}>
              <Photo src={f.img} alt={f.name} className="aspect-[4/5] rounded-t-full" />
              <h3 className="mt-4 text-2xl">{f.name}</h3><p>{f.text}</p>
            </article>)}
          </div>
        </Section>

        <Section id="menu" title="Our special collection" className="bg-choco text-cream">
          <div className="grid gap-8 md:grid-cols-12">
            {specials.map((s, i) => <article key={s.name} className={i % 4 === 0 || i % 4 === 3 ? 'md:col-span-7' : 'md:col-span-5'}>
              <Photo src={s.img} alt={s.name} className="h-80 text-choco" />
              <h3 className="mt-4 text-3xl text-sun">{s.name}</h3><p>{s.text}</p>
            </article>)}
          </div>
        </Section>

        <Section id="story" title="Made with Love. Served with Happiness.">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Photo src="/images/shop.jpg" alt="Frosty Zesty shop" className="h-96" />
            <p className="max-w-md text-xl">Frosty Zesty is our neighbourhood ice cream shop in Pallakkapalayam. Come for a falooda, stay for a chat, and take the sweetness home.</p>
          </div>
        </Section>

        <Section title="Function orders" className="bg-blush">
          <p className="mb-6 max-w-xl text-lg">Ice cream and beeda for birthdays, weddings, family get-togethers and college events.</p>
          <a href={wa('Hi Frosty Zesty, I want to ask about a function order.')} className={`${btn} bg-blue text-white`}>Ask on WhatsApp</a>
        </Section>

        <Section title="From our counter">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {gallery.map(src => <Photo key={src} src={src} alt="Frosty Zesty gallery" className="aspect-square" />)}
          </div>
        </Section>

        <Section id="visit" title="Visit our café">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-4">
              <p className="text-xl">{shop.address}</p><p>{shop.hours}</p>
              <a href={wa('Hi Frosty Zesty!')} className={`${btn} mr-3 bg-pink text-white`}>Chat on WhatsApp</a>
              <a href={shop.instagram} className={`${btn} border border-choco`}>Instagram</a>
            </div>
            <iframe title="Map" loading="lazy" className="h-72 w-full border-0"
              src={`https://maps.google.com/maps?q=${encodeURIComponent('MPK Complex, Pallakkapalayam')}&output=embed`} />
          </div>
        </Section>
      </main>
      <footer className="space-y-4 bg-blue px-5 py-12 text-cream md:px-12">
        <p className="font-serif text-4xl">Frosty Zesty</p><Nav />
        <p><a href={shop.instagram}>Instagram</a> | <a href={`tel:+${shop.whatsapp}`}>+91 97872 30381</a></p>
        <p>{shop.address}</p><p className="font-serif text-2xl text-sun">Every Scoop Tells a Story.</p>
      </footer>
    </MotionConfig>
  )
}
