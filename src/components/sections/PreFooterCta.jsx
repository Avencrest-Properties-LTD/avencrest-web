import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { subscribeNewsletter } from '../../services/newsletter';
import Button from '../ui/Button';
import Container from '../ui/Container';

/**
 * Reusable deep-green pre-footer call-to-action banner with newsletter signup.
 */
export default function PreFooterCta({
  eyebrow = 'START A PROJECT',
  titleLine1 = 'Your vision.',
  titleLine2 = 'Our next conversation.',
  ctaLabel = 'Book a consultation',
  ctaTo = '/contact',
  secondaryCtaLabel,
  secondaryCtaTo,
}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [alreadySubscribed, setAlreadySubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || submitting) return;

    setError(null);
    setAlreadySubscribed(false);
    setSubmitting(true);

    try {
      const result = await subscribeNewsletter({
        email: trimmed,
        source: 'prefooter_cta',
        subscribedAt: new Date().toISOString(),
      });
      if (result.alreadySubscribed) {
        setAlreadySubscribed(true);
        return;
      }
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to subscribe right now. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-primary py-16 text-white lg:py-20">
      <Container>
        {/* Top CTA Row */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            {eyebrow && (
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/65">
                {eyebrow}
              </p>
            )}
            <h2 className="text-3xl font-normal leading-[1.15] tracking-tight text-white sm:text-4xl">
              {titleLine1}
              <br />
              {titleLine2}
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="white" to={ctaTo} className="rounded-md">
              {ctaLabel}
            </Button>
            {secondaryCtaLabel && secondaryCtaTo && (
              <Button variant="ghost-light" to={secondaryCtaTo} className="rounded-md">
                {secondaryCtaLabel}
              </Button>
            )}
          </div>
        </div>

        {/* Newsletter Signup Row */}
        <div className="mt-12 border-t border-white/15 pt-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-md">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/65">
                NEWSLETTER
              </p>
              <p className="text-lg font-normal text-white sm:text-xl">
                Stay updated on new developments &amp; architectural notes.
              </p>
            </div>

            <div className="w-full max-w-lg">
              {subscribed ? (
                <div className="flex items-center gap-3 border border-white/20 bg-white/10 px-4 py-3.5 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                  <span>Thank you for joining our newsletter. We&apos;ll keep you posted.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="prefooter-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="prefooter-newsletter-email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    disabled={submitting}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setAlreadySubscribed(false);
                      if (error) setError(null);
                    }}
                    placeholder="Enter your email address"
                    aria-invalid={Boolean(error) || undefined}
                    className="min-h-[46px] flex-1 border border-white/25 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-white focus:bg-white/15 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 bg-white px-6 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? 'Joining...' : 'Join our newsletter'}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </form>
              )}
              {alreadySubscribed && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-2.5 border border-white/20 bg-white/10 px-3 py-2 text-xs text-white"
                >
                  This email is already in our mailing list.
                </p>
              )}
              {error && (
                <p
                  role="alert"
                  className="mt-2.5 border border-red-300/40 bg-red-950/35 px-3 py-2 text-xs text-red-100"
                >
                  {error}
                </p>
              )}
              <p className="mt-2.5 text-xs text-white/60">
                We don&apos;t spam — only occasional project releases, works, and studio insights.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
