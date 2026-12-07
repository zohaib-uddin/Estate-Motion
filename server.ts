import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import crypto from 'crypto';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

// In-memory session record store (also logs structured rows for verification)
const recentSubmissions: any[] = [];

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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Health Check
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      sheetsConfigured: {
        contact: Boolean(process.env.SHEET_URL_CONTACT || process.env.VITE_SHEET_URL_CONTACT),
        demoRequest: Boolean(process.env.SHEET_URL_DEMO_REQUEST || process.env.VITE_SHEET_URL_DEMO_REQUEST),
        videoBooking: Boolean(process.env.SHEET_URL_VIDEO_BOOKING || process.env.VITE_SHEET_URL_VIDEO_BOOKING),
        quickQuote: Boolean(process.env.SHEET_URL_QUICK_QUOTE || process.env.VITE_SHEET_URL_QUICK_QUOTE),
      },
    });
  });

  // Lead & Form Submission Endpoint -> Forwards to separate .env Google Sheet URLs
  app.post('/api/submit-lead', async (req, res) => {
    try {
      const body = req.body || {};
      const fullName = String(body.fullName || '').trim();
      const email = String(body.email || '').trim();
      const phone = String(body.phone || '').trim();
      const formType = String(body.formType || 'contact_inquiry').trim();

      // Server-side validation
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

      const structuredRecord = {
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
          ? body.selectedServices.join(', ')
          : String(body.selectedServices || ''),
        estimated_price_usd: String(body.estimatedPriceUsd || ''),
        timeline: String(body.timeline || '24-48 Hours'),
        project_details: String(body.projectDetails || ''),
        attachments: Array.isArray(body.attachments) ? body.attachments.join(', ') : '',
        status: 'New Lead',
      };

      const orderedRow = SHEET_COLUMNS.map((col) => structuredRecord[col as keyof typeof structuredRecord] ?? '');

      recentSubmissions.unshift(structuredRecord);
      if (recentSubmissions.length > 100) recentSubmissions.pop();

      const target = getSheetTargetConfig(formType);
      let forwardedToSheet = false;

      if (target.url) {
        try {
          const webhookRes = await fetch(target.url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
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
          : `Inquiry ${recordId} validated and recorded. Configure ${target.envVar} in .env to sync directly to your Google Sheet.`,
      });
    } catch (err) {
      console.error('Lead submission error:', err);
      return res.status(500).json({ success: false, error: 'Internal server error processing inquiry.' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EstateMotion server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
