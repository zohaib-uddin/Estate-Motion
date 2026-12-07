interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default function handler(_req: ApiRequest, res: ApiResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  return res.status(200).json({
    status: 'ok',
    sheetsConfigured: {
      contact: Boolean(process.env.SHEET_URL_CONTACT || process.env.VITE_SHEET_URL_CONTACT),
      demoRequest: Boolean(process.env.SHEET_URL_DEMO_REQUEST || process.env.VITE_SHEET_URL_DEMO_REQUEST),
      videoBooking: Boolean(process.env.SHEET_URL_VIDEO_BOOKING || process.env.VITE_SHEET_URL_VIDEO_BOOKING),
      quickQuote: Boolean(process.env.SHEET_URL_QUICK_QUOTE || process.env.VITE_SHEET_URL_QUICK_QUOTE),
    },
  });
}
