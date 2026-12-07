export const REGEX_PATTERNS = {
  // Letters, spaces, accents, apostrophes, periods, hyphens (2-80 chars)
  fullName: /^[a-zA-Z\u00C0-\u024F\s.'-]{2,80}$/,
  // RFC-aligned practical email validation
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  // International / US phone format (7-16 digits with optional +, spaces, dashes, parens)
  phone: /^(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)?\d{3,4}[\s.-]?\d{3,4}$/,
  // Optional HTTP(S) URL
  url: /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&/=]*)$/,
};

export function validateFullName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Full name is required.';
  if (!REGEX_PATTERNS.fullName.test(trimmed)) {
    return 'Enter a valid name (2–80 letters, no numbers or special symbols).';
  }
  return null;
}

export function validateEmail(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Email address is required.';
  if (!REGEX_PATTERNS.email.test(trimmed)) {
    return 'Enter a valid email address (e.g., name@agency.com).';
  }
  return null;
}

export function validatePhone(value: string, required = true): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return required ? 'Phone number is required.' : null;
  }
  const digitsOnly = trimmed.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15 || !REGEX_PATTERNS.phone.test(trimmed)) {
    return 'Enter a valid phone number (7–15 digits, e.g., +1 555 234 5678).';
  }
  return null;
}

export function validateOptionalUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null; // Optional
  if (!REGEX_PATTERNS.url.test(trimmed)) {
    return 'Enter a valid URL starting with https:// or http:// (or leave blank).';
  }
  return null;
}

export function validateRequiredText(value: string, fieldLabel: string, minLength = 10): string | null {
  const trimmed = value.trim();
  if (!trimmed) return `${fieldLabel} is required.`;
  if (trimmed.length < minLength) {
    return `${fieldLabel} must be at least ${minLength} characters.`;
  }
  return null;
}

export type LeadFormType = 'contact_inquiry' | 'demo_request' | 'video_booking' | 'quick_quote';

export interface LeadSubmissionPayload {
  formType: LeadFormType;
  sourcePage: string;
  sourceButton: string;
  fullName: string;
  email: string;
  phone: string;
  userRole?: string;
  propertyType?: string;
  propertySize?: string;
  propertyAddressOrUrl?: string;
  selectedPackage?: string;
  selectedServices?: string[];
  estimatedPriceUsd?: string;
  timeline?: string;
  projectDetails?: string;
  attachments?: string[];
}

export interface LeadSubmissionResponse {
  success: boolean;
  recordId: string;
  submittedAt: string;
  sheetTarget: string;
  forwardedToSheet: boolean;
  message: string;
}

export async function submitLeadToServer(payload: LeadSubmissionPayload): Promise<LeadSubmissionResponse> {
  const response = await fetch('/api/submit-lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const rawText = await response.text();
  let data: (LeadSubmissionResponse & { error?: string }) | null = null;
  try {
    data = rawText ? (JSON.parse(rawText) as LeadSubmissionResponse & { error?: string }) : null;
  } catch {
    data = null;
  }

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.error ||
        (response.status === 404
          ? 'Form submission endpoint (/api/submit-lead) was not found on the server.'
          : `Failed to submit inquiry (HTTP ${response.status}). Please try again.`)
    );
  }
  return data;
}
