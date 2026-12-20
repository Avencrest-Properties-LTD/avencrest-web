const API_BASE_URL = (
  import.meta.env?.VITE_API_BASE_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

export class NewsletterApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'NewsletterApiError';
    this.status = status;
    this.code = code;
  }
}

function extractErrorMessage(payload) {
  const details = payload?.error?.details;
  if (details && typeof details === 'object') {
    for (const messages of Object.values(details)) {
      if (Array.isArray(messages) && typeof messages[0] === 'string' && messages[0]) {
        return messages[0];
      }
    }
  }
  return payload?.error?.message || 'Unable to subscribe right now. Please try again.';
}

/**
 * Subscribes an email address to Avencrest Integrated Limited newsletter updates.
 */
export async function subscribeNewsletter({
  email,
  source = 'prefooter_cta',
  subscribedAt = new Date().toISOString(),
}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/v1/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source, subscribedAt }),
    });
  } catch {
    throw new NewsletterApiError(
      0,
      'NETWORK_ERROR',
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new NewsletterApiError(
      response.status,
      data?.error?.code || 'REQUEST_FAILED',
      extractErrorMessage(data),
    );
  }

  return {
    data,
    alreadySubscribed: response.status === 200,
  };
}
