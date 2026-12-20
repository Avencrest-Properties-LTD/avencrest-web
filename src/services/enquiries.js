const API_BASE_URL = (
  import.meta.env?.VITE_API_BASE_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

const FIELD_LABELS = {
  fullName: 'Full name',
  email: 'Email address',
  phone: 'Phone number',
  organization: 'Organization',
  service: 'Partnership area',
  focus: 'Your focus',
  stage: 'Project stage',
  interests: 'Area of interest',
  location: 'Location',
  budget: 'Estimated budget',
  message: 'Message',
  privacyAccepted: 'Privacy consent',
};

export class EnquiryApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'EnquiryApiError';
    this.status = status;
    this.code = code;
  }
}

function extractErrorMessage(payload, status) {
  if (status === 429) {
    return 'Too many inquiries submitted recently. Please wait a few minutes and try again.';
  }

  const details = payload?.error?.details;
  if (details && typeof details === 'object') {
    for (const [field, messages] of Object.entries(details)) {
      if (Array.isArray(messages) && typeof messages[0] === 'string' && messages[0]) {
        const label = FIELD_LABELS[field];
        return label ? `${label}: ${messages[0]}` : messages[0];
      }
    }
  }

  return payload?.error?.message || 'Unable to submit your inquiry right now. Please try again.';
}

/**
 * Submits a public inquiry (INVESTMENT, PARTNERSHIP, or CONTACT) to the Avencrest Integrated Limited backend API.
 */
export async function submitEnquiry(payload) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new EnquiryApiError(
      0,
      'NETWORK_ERROR',
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new EnquiryApiError(
      response.status,
      data?.error?.code || 'REQUEST_FAILED',
      extractErrorMessage(data, response.status),
    );
  }

  return data;
}
