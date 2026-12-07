import crypto from 'crypto';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

const SHEET_COLUMNS = [
  'record_id',
  'submitted_at',
  'form_type',
  'source_page',
  'source_button',
  'full_name',
  'email',
  'phone',
  'user_role',
  'property_type',
  'property_size',
  'property_address_or_url',
  'selected_package',
  'selected_services',
  'estimated_price_usd',
  'timeline',
  'project_details',
  'attachments',
  'status',
];

function getSheetTargetConfig(formType: string) {
  switch (formType) {
    case 'demo_request':
      return {
        envVar: 'SHEET_URL_DEMO_REQUEST',
        url: process.env.SHEET_URL_DEMO_REQUEST || process.env.VITE_SHEET_URL_DEMO_REQUEST || '',
      };
    case 'video_booking':
      return {
        envVar: 'SHEET_URL_VIDEO_BOOKING',
        url: process.env.SHEET_URL_VIDEO_BOOKING || process.env.VITE_SHEET_URL_VIDEO_BOOKING || '',
      };
    case 'quick_quote':
      return {
        envVar: 'SHEET_URL_QUICK_QUOTE',
        url: process.env.SHEET_URL_QUICK_QUOTE || process.env.VITE_SHEET_URL_QUICK_QUOTE || '',
      };
    case 'contact_inquiry':
    default:
      return {
        envVar: 'SHEET_URL_CONTACT',
        url: process.env.SHEET_URL_CONTACT || process.env.VITE_SHEET_URL_CONTACT || '',
      };
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed. Use POST.' });
  }

  try {
    let body: Record<string, unknown> = {};
    if (typeof req.body === 'string') {
      try {
        body = JSON.parse(req.body) as Record<string, unknown>;
      } catch {
        body = {};
      }
    } else if (req.body && typeof req.body === 'object') {
      body = req.body as Record<string, unknown>;
    }

    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const formType = String(body.formType || 'contact_inquiry').trim();

    const nameRegex = /^[a-zA-Z\u00C0-\u024F\s.'-]{2,80}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!nameRegex.test(fullName)) {
      return res.status(400).json({ success: false, error: 'Please provide a valid full name.' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
    }
    if (phone) {
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        return res.status(400).json({ success: false, error: 'Please provide a valid phone number.' });
      }
    }

    const now = new Date();
    const dateCode = now.toISOString().slice(0, 10).replace(/-/g, '');
    const randomHex = crypto.randomBytes(3).toString('hex').toUpperCase();
    const recordId = `EM-${dateCode}-${randomHex}`;
    const submittedAt = now.toISOString();

    const structuredRecord: Record<string, string> = {
      record_id: recordId,
      submitted_at: submittedAt,
      form_type: formType,
      source_page: String(body.sourcePage || 'home'),
      source_button: String(body.sourceButton || 'Submit'),
      full_name: fullName,
      email,
      phone: phone || 'Not Provided',
      user_role: String(body.userRole || 'Not Specified'),
      property_type: String(body.propertyType || 'Not Specified'),
      property_size: String(body.propertySize || 'Not Specified'),
      property_address_or_url: String(body.propertyAddressOrUrl || ''),
      selected_package: String(body.selectedPackage || 'Not Specified'),
      selected_services: Array.isArray(body.selectedServices)
        ? body.selectedServices.map((s) => String(s)).join(', ')
        : String(body.selectedServices || ''),
      estimated_price_usd: String(body.estimatedPriceUsd || ''),
      timeline: String(body.timeline || '24-48 Hours'),
      project_details: String(body.projectDetails || ''),
      attachments: Array.isArray(body.attachments)
        ? body.attachments.map((a) => String(a)).join(', ')
        : '',
      status: 'New Lead',
    };

    const orderedRow = SHEET_COLUMNS.map((col) => structuredRecord[col] ?? '');

    const target = getSheetTargetConfig(formType);
    let forwardedToSheet = false;

    if (target.url) {
      try {
        const webhookRes = await fetch(target.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          redirect: 'follow',
          body: JSON.stringify({
            initializeHeadersIfEmpty: true,
            columns: SHEET_COLUMNS,
            row: orderedRow,
            data: structuredRecord,
          }),
        });
        forwardedToSheet = webhookRes.ok || webhookRes.status === 302;
      } catch (sheetErr) {
        console.warn(`Google Sheet forward warning (${target.envVar}):`, sheetErr);
      }
    }

    return res.status(200).json({
      success: true,
      recordId,
      submittedAt,
      sheetTarget: target.envVar,
      forwardedToSheet,
      columns: SHEET_COLUMNS,
      message: forwardedToSheet
        ? `Inquiry ${recordId} saved and synced to ${target.envVar}.`
        : `Inquiry ${recordId} validated and recorded. Configure ${target.envVar} in environment variables to sync directly to your Google Sheet.`,
    });
  } catch (err) {
    console.error('Vercel lead submission error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error processing inquiry.' });
  }
}
