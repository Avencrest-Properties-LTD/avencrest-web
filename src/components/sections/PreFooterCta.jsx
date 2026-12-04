import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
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
}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  /*
   * Newsletter API Payload Specification (for backend integration):
   * Endpoint: POST /api/v1/newsletter
   * Request Body (application/json):
   * {
   *   "email": "subscriber@example.com",
   *   "source": "prefooter_cta",
   *   "subscribedAt": "2026-12-04T19:30:00.000Z"
   * }
   * Success Response (201 Created):
   * {
   *   "success": true,
   *   "id": "sub_01J...",
   *   "email": "subscriber@example.com",
   *   "status": "subscribed",
   *   "message": "Subscribed to Avencrest updates."
   * }
   */
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    // Placeholder until POST /api/v1/newsletter is connected
    console.log('Newsletter payload:', {
      email: trimmed,
      source: 'prefooter_cta',
      subscribedAt: new Date().toISOString(),
    });
    setSubscribed(true);
    setEmail('');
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

          <Button variant="white" to={ctaTo} className="rounded-md">
            {ctaLabel}
          </Button>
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="min-h-[46px] flex-1 border border-white/25 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-white focus:bg-white/15 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 bg-white px-6 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Join our newsletter
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </form>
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
