const API_BASE_URL = (
  import.meta.env?.VITE_API_BASE_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

async function fetchContentItems(path, errorMessage) {
  const response = await fetch(`${API_BASE_URL}${path}`);
  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.error?.message || errorMessage);
  }

  const items = Array.isArray(payload?.items) ? payload.items : [];
  return [...items].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
}

/**
 * Fetches active partners managed in the Avencrest Integrated Limited Admin Dashboard.
 */
export function fetchActivePartners() {
  return fetchContentItems(
    '/v1/content/partners',
    'Unable to load partners right now.',
  );
}

/**
 * Fetches published testimonials managed in the Avencrest Integrated Limited Admin Dashboard.
 */
export function fetchPublishedTestimonials() {
  return fetchContentItems(
    '/v1/content/testimonials',
    'Unable to load testimonials right now.',
  );
}
