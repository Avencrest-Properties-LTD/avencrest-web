import Container from '../ui/Container';

function getPartnerMark(partner) {
  if (partner.mark && partner.mark.trim()) {
    return partner.mark.trim();
  }
  const words = String(partner.name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return words
    .slice(0, 3)
    .map((word) => word[0]?.toUpperCase() || '')
    .join('');
}

export default function PartnerCarousel({ items = [], loading = false, error = null }) {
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

        {items.length > 0 ? (
          <div className="mt-8 overflow-hidden border-y border-primary/10 py-5">
            <div className="partner-marquee-track flex w-max">
              {[false, true].map((isCopy) => (
                <div
                  key={isCopy ? 'copy' : 'primary'}
                  aria-hidden={isCopy || undefined}
                  className={`flex shrink-0 gap-4 pr-4 ${isCopy ? 'partner-marquee-copy' : ''}`}
                >
                  {items.map((partner) => {
                    const visual = partner.logoUrl ? (
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="max-h-16 max-w-[180px] object-contain transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-sm font-semibold tracking-wide text-white transition-transform group-hover:scale-105"
                      >
                        {getPartnerMark(partner)}
                      </span>
                    );

                    const cardClass =
                      'group flex min-h-28 w-[min(82vw,360px)] items-center justify-center border border-primary/10 bg-[#FAF9F5] p-5 transition-colors hover:border-primary/30 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-[330px]';

                    if (partner.website) {
                      return (
                        <a
                          key={`${isCopy ? 'copy-' : ''}${partner.id ?? partner.name}`}
                          href={partner.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isCopy ? -1 : undefined}
                          aria-label={`Visit ${partner.name}`}
                          className={cardClass}
                        >
                          {visual}
                        </a>
                      );
                    }

                    return (
                      <div
                        key={`${isCopy ? 'copy-' : ''}${partner.id ?? partner.name}`}
                        className={cardClass}
                      >
                        {visual}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p
            role={error ? 'alert' : undefined}
            className="mt-8 border-y border-primary/10 py-8 text-center text-sm text-muted"
          >
            {error || (loading ? 'Loading partners…' : 'No active partners listed right now.')}
          </p>
        )}
      </Container>
    </section>
  );
}
