import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'
import { job, clients } from '../../data/clients'
import SectionLabel from '../../components/ui/SectionLabel'
import RevealText from '../../components/ui/RevealText'
import Reveal from '../../components/ui/Reveal'
import Button from '../../components/ui/Button'
import StoreCard from '../../components/work/StoreCard'
import Workshop from '../../components/work/Workshop'

/** Gap between stacked cards' top edges, so the ones behind peek out like a deck. */
const PEEK = 1.1 // rem

/**
 * Freelance: the live client stores as a deck of cards.
 * Desktop: each card sticks under the navbar and the next one slides over it,
 * while the one behind settles back (scales down, dims). Phones/tablets: plain stacked cards.
 * Plain CSS sticky does the stacking; GSAP only adds the settle-back, so nothing is pinned.
 */
export default function ClientWork() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref)
      const cards = q('.sc-card')
      if (prefersReducedMotion()) return

      // every card's story rises in once
      cards.forEach((card) => {
        gsap.from(card.querySelectorAll('.sc-copy > *'), {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 75%', once: true },
        })
        gsap.from(card.querySelector('.sc-shots'), {
          y: 60,
          opacity: 0,
          duration: 1.3,
          ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 80%', once: true },
        })
      })

      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        // Sticky cards can't be measured reliably once stuck, so measure the (static) deck and
        // work out each card's natural position from the heights before it.
        const deck = q('.sc-deck')[0]
        const naturalTop = (i) => {
          const gap = parseFloat(getComputedStyle(deck).rowGap) || 0
          return cards.slice(0, i).reduce((y, c) => y + c.offsetHeight + gap, 0)
        }
        cards.slice(0, -1).forEach((card, i) => {
          const next = cards[i + 1]
          // from the moment the next card enters the screen until it reaches its sticky spot
          const st = {
            trigger: deck,
            start: () => `top+=${naturalTop(i + 1)} bottom`,
            end: () => `top+=${naturalTop(i + 1)} ${parseFloat(getComputedStyle(next).top) || 0}px`,
            scrub: true,
            invalidateOnRefresh: true,
          }
          gsap.to(card, { scale: 0.92, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: st })
          gsap.to(card.querySelector('.sc-shade'), { opacity: 0.55, ease: 'none', scrollTrigger: st })
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="py-28 md:py-44" aria-labelledby="dayjob-title">
      <div className="container-x flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div>
          <SectionLabel index="03">Freelance</SectionLabel>
          <RevealText as="h2" type="chars" id="dayjob-title" className="type-display mt-8 text-[clamp(3.4rem,9vw,10rem)]">
            {job.title}
          </RevealText>
          <RevealText as="p" type="words" className="type-serif text-[clamp(2.2rem,5vw,5.5rem)] leading-none text-accent">
            shipping stores for real brands.
          </RevealText>
        </div>
        <Reveal className="max-w-[40ch] lg:pb-3">
          <p className="type-label flex items-center gap-2 text-muted">
            <span className="pulse-dot size-1.5 rounded-full bg-accent" />
            {job.type}
            {job.company ? ` · ${job.company}` : ''} · since {job.since}
          </p>
          <p className="mt-4 text-lg leading-relaxed text-fg/80">{job.summary}</p>
          <p className="type-label mt-6 text-muted">{String(clients.length).padStart(2, '0')} live stores</p>
        </Reveal>
      </div>

      {/* The deck */}
      <div className="sc-deck container-x mt-16 flex flex-col gap-8 md:mt-24 lg:gap-[16svh]">
        {clients.map((c, i) => (
          <StoreCard
            key={c.slug}
            client={c}
            index={i}
            total={clients.length}
            className="lg:sticky lg:top-[var(--top)]"
            style={{ '--top': `calc(var(--nav-h) + 0.75rem + ${i * PEEK}rem)` }}
          />
        ))}
      </div>

      <div className="container-x">
        <Reveal className="mt-24 md:mt-32">
          <Workshop />
        </Reveal>
        <div className="mt-12 flex justify-center">
          <Button to="/work" variant="outline">
            All client & personal work
          </Button>
        </div>
      </div>
    </section>
  )
}
