import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Container from '../ui/Container';
import { fetchPublishedFaqs } from '../../services/faqs';

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-primary/10">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-secondary"
        aria-expanded={open}
      >
        <h3 className="text-base font-medium text-ink sm:text-lg">{question}</h3>
        {open ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-muted" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-muted" />
        )}
      </button>
      {open && (
        <div className="pb-6 pr-10">
          <p className="text-sm leading-relaxed text-muted">{answer}</p>
        </div>
      )}
    </div>
  );
}

/**
 * Renders an FAQ accordion section backed by published entries from the Admin Dashboard.
 */
export default function FaqSection({ category, eyebrow, heading }) {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    const loadFaqs = async (showLoading) => {
      if (showLoading) {
        setLoading(true);
        setError(false);
      }

      try {
        const items = await fetchPublishedFaqs(category);
        if (!active) return;
        setFaqs(items);
        setError(false);
      } catch {
        if (!active) return;
        if (showLoading) {
          setError(true);
        }
      } finally {
        if (active && showLoading) {
          setLoading(false);
        }
      }
    };

    loadFaqs(true);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        loadFaqs(false);
      }
    };
    const handleFocus = () => loadFaqs(false);

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      active = false;
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [category]);

  if (!loading && !error && faqs.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              {eyebrow}
            </p>
          )}
          <h2 className="mb-10 text-3xl font-normal leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[42px]">
            {heading}
          </h2>

          {loading ? (
            <div
              role="status"
              aria-label="Loading FAQs"
              className="divide-y divide-primary/10 border-t border-primary/10"
            >
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="border-b border-primary/10 py-6">
                  <div className="h-5 w-2/3 animate-pulse bg-primary/10" />
                </div>
              ))}
            </div>
          ) : error ? (
            <p className="border-t border-primary/10 py-6 text-sm text-muted">
              Frequently asked questions are temporarily unavailable.
            </p>
          ) : (
            <div className="divide-y divide-primary/10 border-t border-primary/10">
              {faqs.map((faq) => (
                <FaqItem
                  key={faq.id ?? faq.question}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
