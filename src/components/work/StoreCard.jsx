import { ArrowUpRight } from 'lucide-react'
import Button from '../ui/Button'

const pad = (n) => String(n).padStart(2, '0')

/**
 * One live client store as a full-width card, tinted with the store's own colour (`--brand`).
 * Left: the story. Right: a collage of the two screenshots (cover + `gallery`).
 * On Home the cards stack: each one sticks under the navbar and the next slides over it (see ClientWork).
 */
export default function StoreCard({ client, index, total, className = '', style }) {
  return (
    <article
      className={`sc-card group relative overflow-hidden rounded-[1.75rem] border border-line md:rounded-[2.25rem] ${className}`}
      style={{
        '--brand': client.brand,
        background: 'color-mix(in oklab, var(--brand) 9%, var(--bg-elev))',
        ...style,
      }}
    >
      {/* brand light */}
      <span aria-hidden="true" className="pointer-events-none absolute -right-[15%] -top-[35%] size-[70%] rounded-full bg-[var(--brand)] opacity-20 blur-[140px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-[45%] -left-[20%] size-[60%] rounded-full bg-[var(--brand)] opacity-10 blur-[140px]" />

      <div className="relative grid gap-10 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-[clamp(2rem,4svh,3.25rem)]">
        {/* Story */}
        <div className="sc-copy flex flex-col gap-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-4">
            <span className="type-label flex items-center gap-2 text-muted">
              <span className="size-2 rounded-full bg-[var(--brand)]" />
              {client.industry}
            </span>
            <span className="type-label tabular-nums text-muted">
              {pad(index + 1)} / {pad(total)}
            </span>
          </div>

          <div>
            <h3 className="type-display text-[length:clamp(2.9rem,min(5.4vw,10svh),5.75rem)]">{client.name}</h3>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-fg/80 xl:text-lg">{client.summary}</p>
          </div>

          <ul className="grid gap-2.5 border-t border-[color-mix(in_oklab,var(--brand)_35%,var(--line))] pt-6">
            {client.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-[0.95rem]">
                <span className="h-px w-5 shrink-0 bg-[var(--brand)]" />
                {h}
              </li>
            ))}
          </ul>

          <div>
            <Button href={client.url} target="_blank" rel="noreferrer" variant="solid">
              Visit live store
            </Button>
          </div>
        </div>

        {/* Screens */}
        <a
          href={client.url}
          target="_blank"
          rel="noreferrer"
          data-cursor="Visit"
          aria-label={`Visit ${client.name} (opens the live store)`}
          className="sc-shots relative -order-1 block pb-[12%] pl-[9%] lg:order-none lg:col-span-7"
        >
          <span className="relative block aspect-video overflow-hidden rounded-[1rem] border border-line bg-bg shadow-[0_40px_90px_-40px_rgb(0_0_0/0.55)] md:rounded-[1.35rem]">
            <img
              src={client.image}
              alt={`${client.name} storefront`}
              width="1920"
              height="1080"
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.04]"
            />
            <span className="type-label absolute left-3 top-3 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 !text-[0.6rem] normal-case tracking-[0.06em] text-bone backdrop-blur-md md:left-4 md:top-4">
              <span className="pulse-dot size-1.5 rounded-full bg-[var(--brand)]" />
              {client.domain}
            </span>
          </span>

          {client.gallery && (
            <span className="absolute bottom-0 left-0 block aspect-video w-[44%] -rotate-3 overflow-hidden rounded-[0.75rem] border border-line bg-bg shadow-[0_30px_70px_-25px_rgb(0_0_0/0.6)] transition-transform duration-700 ease-expo group-hover:-translate-y-2 group-hover:rotate-0 md:rounded-[1rem]">
              <img
                src={client.gallery}
                alt=""
                aria-hidden="true"
                width="1920"
                height="1080"
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </span>
          )}

          <span
            aria-hidden="true"
            className="absolute bottom-[2%] right-0 grid size-12 place-items-center rounded-full bg-[var(--brand)] text-bone shadow-lg transition-transform duration-700 ease-expo group-hover:rotate-45 md:size-14"
          >
            <ArrowUpRight className="size-5" strokeWidth={2.2} />
          </span>
        </a>
      </div>

      {/* dims the card as the next one slides over it */}
      <span aria-hidden="true" className="sc-shade pointer-events-none absolute inset-0 bg-bg opacity-0" />
    </article>
  )
}
