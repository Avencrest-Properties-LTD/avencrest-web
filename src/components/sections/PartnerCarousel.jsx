import Container from '../ui/Container';

export default function PartnerCarousel({ items = [] }) {
  if (!items.length) return null;

  return (
    <section aria-labelledby="partner-carousel-heading" className="bg-white py-16 lg:py-20">
      <Container>
        <div className="flex flex-col justify-center gap-5 sm:flex-row sm:items-end">
            <h2
              id="partner-carousel-heading"
              className="text-2xl font-normal tracking-tight text-ink sm:text-3xl"
            >
              Trusted partners. Shared standards.
            </h2>
        </div>

        <div className="mt-8 overflow-hidden border-y border-primary/10 py-5">
          <div className="partner-marquee-track flex w-max">
            {[false, true].map((isCopy) => (
              <div
                key={isCopy ? 'copy' : 'primary'}
                aria-hidden={isCopy || undefined}
                className={`flex shrink-0 gap-4 pr-4 ${isCopy ? 'partner-marquee-copy' : ''}`}
              >
                {items.map((partner) => (
                  <a
                    key={`${isCopy ? 'copy-' : ''}${partner.name}`}
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isCopy ? -1 : undefined}
                    aria-label={`Visit ${partner.name} (sample partner website)`}
                    className="group flex min-h-28 w-[min(82vw,360px)] items-center justify-center border border-primary/10 bg-[#FAF9F5] p-5 transition-colors hover:border-primary/30 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-[330px]"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-sm font-semibold tracking-wide text-white transition-transform group-hover:scale-105"
                    >
                      {partner.mark}
                    </span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
