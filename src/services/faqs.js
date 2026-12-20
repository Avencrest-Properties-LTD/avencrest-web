const API_BASE_URL = (
  import.meta.env?.VITE_API_BASE_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

/**
 * Fetches published FAQs for a specific category ('CONTACT' | 'INVESTMENT')
 * from the Avencrest Integrated Limited backend API.
 */
export async function fetchPublishedFaqs(category) {
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  const response = await fetch(`${API_BASE_URL}/v1/content/faqs${query}`);
  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      payload?.error?.message || 'Unable to load frequently asked questions.',
    );
  }

  const items = Array.isArray(payload?.items) ? payload.items : [];
  return items
    .filter((item) => !category || item.category === category)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
}
