import Img from '../components/Img'
import Reveal from '../components/Reveal'
import { EDITORIAL } from '../data/lookbook'
import { SITE } from '../config/site'
import { useTitle } from '../hooks/useTitle'

function Section({ id, label, children }) {
  return (
    <section id={id} className="grid scroll-mt-28 grid-cols-12 gap-y-6 border-t border-hair px-5 py-16 md:px-10 md:py-24">
      <h2 className="label col-span-12 text-stone md:col-span-3">{label}</h2>
      <div className="col-span-12 max-w-2xl space-y-5 md:col-span-7 md:col-start-5">{children}</div>
    </section>
  )
}

export default function Info() {
  useTitle('Info')
  return (
    <div className="pt-28 md:pt-40">
      <header className="grid grid-cols-12 gap-y-10 px-5 pb-20 md:px-10 md:pb-32">
        <div className="col-span-12 md:col-span-6">
          <p className="label mb-5 text-stone">About</p>
          <h1 className="display text-[18vw] md:text-[8.5rem]">{SITE.brand.charAt(0) + SITE.brand.slice(1).toLowerCase()}</h1>
          <p className="display mt-10 max-w-lg text-[1.75rem] leading-tight text-charcoal">
            From the Latin <em>ulcisci</em> — to avenge. A small studio in {SITE.city} making clothes against the
            disposable: heavy cloth, hand-finished hardware, nothing seasonal.
          </p>
        </div>
        <Reveal className="col-span-12 md:col-span-5 md:col-start-8">
          <Img src={EDITORIAL.about} alt={EDITORIAL.aboutAlt} ratio="4/5" sizes="(min-width: 768px) 40vw, 100vw" />
        </Reveal>
      </header>

      <Section id="studio" label="The studio">
        <p className="display text-2xl leading-snug">
          Each collection is small and released once. Pieces are cut in limited runs by family workshops in Japan,
          Italy and Portugal, and our sterling is cast and oxidised by hand in Los Angeles.
        </p>
        <p className="text-stone">
          We do not discount. We do not restock on demand. When something is gone, it joins the archive.
        </p>
      </Section>

      <Section id="contact" label="Contact">
        <p>
          General &amp; orders —{' '}
          <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a>
        </p>
        <p>
          Instagram —{' '}
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            @{SITE.brand.toLowerCase()}
          </a>
        </p>
        <p className="text-stone">Studio visits by appointment, Tuesday to Saturday.</p>
      </Section>

      <Section id="shipping" label="Shipping & Returns">
        <p>
          <strong className="font-medium">Shipping.</strong> Complimentary standard shipping worldwide, 4–6 business
          days. Express (1–2 business days) is available at checkout for {`$30`}. Orders placed before 12pm PT ship
          the same day.
        </p>
        <p>
          <strong className="font-medium">Returns.</strong> Returns and exchanges are accepted within 30 days of
          delivery for unworn pieces with original tags. Return shipping is on us. Sterling and made-to-order items
          are final sale.
        </p>
        <p className="text-stone">Duties and taxes are included for the US, UK, EU and Japan.</p>
      </Section>

      <Section id="care" label="Care">
        <p>Wash cold, inside out, and rarely. Dry flat, away from heat. Leather and shearling: professional care only.</p>
        <p className="text-stone">
          Sterling darkens with time by design. Polish with a soft cloth if you prefer it bright; leave it if you don’t.
        </p>
      </Section>
    </div>
  )
}
