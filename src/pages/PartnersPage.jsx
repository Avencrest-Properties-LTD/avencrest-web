import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui';
import { fetchActivePartners } from '../services/content';
import { submitEnquiry } from '../services/enquiries';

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

const INITIAL_FORM_STATE = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  partnershipType: '',
  message: '',
  privacyAccepted: false,
};

const PARTNERSHIP_TYPES = [
  'Design & architecture',
  'Engineering & construction',
  'Land & development',
  'Investment',
  'Other',
];

export default function PartnersPage() {
  const [partners, setPartners] = useState([]);
  const [loadingPartners, setLoadingPartners] = useState(true);
  const [partnersError, setPartnersError] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    let active = true;

    const loadPartners = async (showLoading) => {
      if (showLoading) {
        setLoadingPartners(true);
        setPartnersError(false);
      }

      try {
        const items = await fetchActivePartners();
        if (!active) return;
        setPartners(items);
        setPartnersError(false);
      } catch {
        if (!active) return;
        if (showLoading) {
          setPartnersError(true);
        }
      } finally {
        if (active && showLoading) {
          setLoadingPartners(false);
        }
      }
    };

    loadPartners(true);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        loadPartners(false);
      }
    };
    const handleFocus = () => loadPartners(false);

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      active = false;
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setError(null);
    setSubmitting(true);

    try {
      const result = await submitEnquiry({
        kind: 'PARTNERSHIP',
        fullName: formData.fullName.trim(),
        organization: formData.organization.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.partnershipType.trim(),
        message: formData.message.trim(),
        privacyAccepted: formData.privacyAccepted,
      });
      setReferenceId(result?.referenceId || '');
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your partnership inquiry right now. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setReferenceId('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <>
      <Helmet>
        <title>Our Partners | Avencrest Integrated Limited</title>
        <meta
          name="description"
          content="Meet the collaborators who share Avencrest Integrated Limited's commitment to thoughtful design, disciplined delivery, and enduring value. Explore partnership opportunities."
        />
      </Helmet>

      <section className="bg-primary py-20 text-white lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-white/65">
              OUR PARTNERS
            </p>
            <h1 className="text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl lg:text-[60px]">
              Better places are
              <br />
              built together.
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              We believe the best outcomes come from trusted relationships. We bring
              together people with complementary expertise, shared values, and a
              commitment to doing thoughtful work well.
            </p>
            <p className="mt-5 max-w-2xl text-xs leading-relaxed text-white/60">
              Our philosophy is grounded in clarity, accountability, and mutual respect:
              align early, communicate openly, and take responsibility for the quality
              of every stage.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#F7F6F2] py-16 lg:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                THE PEOPLE BESIDE US
              </p>
              <h2 className="text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                A shared commitment to quality.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-muted">
              From design and engineering to development, each relationship adds
              specialist knowledge and care to the places we create.
            </p>
          </div>

          {loadingPartners ? (
            <div
              role="status"
              aria-label="Loading partners"
              className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="h-52 animate-pulse border border-primary/10 bg-white p-6 sm:p-8"
                />
              ))}
            </div>
          ) : partnersError ? (
            <p className="mt-8 border border-primary/10 bg-white p-6 text-sm text-muted">
              Partners could not be loaded right now.
            </p>
          ) : partners.length === 0 ? (
            <p className="mt-8 border border-primary/10 bg-white p-6 text-sm text-muted">
              No active partners listed right now.
            </p>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {partners.map((partner) => {
                const badge = partner.logoUrl ? (
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    className="h-16 w-16 shrink-0 rounded-full border border-primary/10 bg-white object-contain p-1.5"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold tracking-wide text-white"
                  >
                    {getPartnerMark(partner)}
                  </span>
                );

                const headerMeta = (
                  <span className="text-right">
                    {partner.focus && (
                      <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                        {partner.focus}
                      </span>
                    )}
                    <span className="mt-2 block text-lg font-medium leading-snug text-ink transition-colors group-hover:text-secondary">
                      {partner.name}
                    </span>
                    {partner.website && (
                      <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-secondary">
                        Visit website <span aria-hidden="true">↗</span>
                      </span>
                    )}
                  </span>
                );

                return (
                  <article
                    key={partner.id ?? partner.name}
                    className="flex flex-col border border-primary/10 bg-white p-6 sm:p-8"
                  >
                    {partner.website ? (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${partner.name}`}
                        className="group flex min-h-36 items-center justify-between gap-4 border-b border-primary/10 pb-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        {badge}
                        {headerMeta}
                      </a>
                    ) : (
                      <div className="flex min-h-36 items-center justify-between gap-4 border-b border-primary/10 pb-6">
                        {badge}
                        {headerMeta}
                      </div>
                    )}
                    {partner.description && (
                      <p className="mt-5 text-sm leading-relaxed text-muted">
                        {partner.description}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      <section id="partner-enquiry" className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                WORK WITH US
              </p>
              <h2 className="text-3xl font-normal leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Let&apos;s build
                <br />
                something lasting.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                If our approach resonates with your work, tell us a little about your
                organization and the partnership you have in mind.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                All partnership enquiries are reviewed directly by our team.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-primary/10 bg-[#FAF9F5] p-6 sm:p-8 lg:p-10">
                {submitted ? (
                  <div className="flex flex-col items-start py-10 text-left">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center bg-primary text-white">
                      <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                      Thank you for your interest.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                      Your partner inquiry has been received. We appreciate you sharing
                      more about your organization.
                    </p>
                    {referenceId && (
                      <p className="mt-3 text-xs font-medium tracking-wide text-primary">
                        Reference: {referenceId}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 inline-flex min-h-[48px] items-center justify-center bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#002f28] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="mb-2 text-xl font-medium text-ink sm:text-2xl">
                      Tell us about your organization
                    </h3>
                    <p className="mb-8 text-xs text-muted">
                      Share a few details to begin a conversation.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="partner-full-name" className="mb-2 block text-xs font-medium text-ink">
                            Full name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="partner-full-name"
                            name="fullName"
                            type="text"
                            autoComplete="name"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Full name"
                            className="w-full border border-primary/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                          />
                        </div>
                        <div>
                          <label htmlFor="partner-organization" className="mb-2 block text-xs font-medium text-ink">
                            Organization <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="partner-organization"
                            name="organization"
                            type="text"
                            autoComplete="organization"
                            required
                            value={formData.organization}
                            onChange={handleChange}
                            placeholder="Organization name"
                            className="w-full border border-primary/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="partner-email" className="mb-2 block text-xs font-medium text-ink">
                            Email address <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="partner-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@organization.com"
                            className="w-full border border-primary/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                          />
                        </div>
                        <div>
                          <label htmlFor="partner-phone" className="mb-2 block text-xs font-medium text-ink">
                            Phone number
                          </label>
                          <input
                            id="partner-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+234"
                            className="w-full border border-primary/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="partner-type" className="mb-2 block text-xs font-medium text-ink">
                          Partnership area <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="partner-type"
                          name="partnershipType"
                          required
                          value={formData.partnershipType}
                          onChange={handleChange}
                          className="w-full border border-primary/15 bg-white px-4 py-3 text-sm text-ink focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        >
                          <option value="" disabled>
                            Select an area
                          </option>
                          {PARTNERSHIP_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="partner-message" className="mb-2 block text-xs font-medium text-ink">
                          Tell us about the opportunity <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="partner-message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Share a little about your organization and how you would like to work together."
                          className="w-full resize-y border border-primary/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        />
                      </div>

                      <label className="flex items-start gap-3 text-xs leading-relaxed text-muted">
                        <input
                          name="privacyAccepted"
                          type="checkbox"
                          required
                          checked={formData.privacyAccepted}
                          onChange={handleChange}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                        />
                        <span>
                          I agree to the processing of my information in accordance with
                          the <Link className="font-medium text-primary underline" to="/privacy">Privacy Notice</Link>.
                        </span>
                      </label>

                      {error && (
                        <p
                          role="alert"
                          className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800"
                        >
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-primary px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#002f28] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submitting ? 'Submitting...' : 'Submit partnership inquiry'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
