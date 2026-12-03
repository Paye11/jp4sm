import Image from 'next/image'
import partnerLogo from '../images/partner.png'
import { Reveal } from '@/components/reveal'

const partners = [
  {
    name: 'Partner organisation',
    logo: partnerLogo,
  },
]

export function PartnersSection() {
  return (
    <section className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Our Partners
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground text-balance sm:text-4xl">
              Working together to advance the Gospel
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              We partner with like-minded churches, humanitarian, and
              faith-based organisations locally and internationally to advance
              evangelism, discipleship, community development, and relief
              efforts.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
          {partners.map((partner, i) => (
            <Reveal key={partner.name} delay={(i % 3) as 0 | 1 | 2}>
              <div className="flex h-32 w-64 items-center justify-center rounded-2xl border border-border bg-card px-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg">
                <div className="relative h-16 w-full">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    fill
                    sizes="192px"
                    className="object-contain"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
