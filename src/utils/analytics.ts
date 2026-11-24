// Analytics Foundation for EstateMotion
// Tracks key conversion events for marketing analysis without collecting sensitive personal data.

export type EventName = 
  | 'demo_request_click'
  | 'contact_form_submit'
  | 'pricing_package_click'
  | 'portfolio_project_view'
  | 'portfolio_video_play'
  | 'service_cta_click'
  | 'custom_package_request'
  | 'before_after_interaction'
  | 'estimator_modal_open';

export interface EventPayload {
  [key: string]: any;
}

export const trackEvent = (eventName: EventName, payload?: EventPayload) => {
  if (typeof window !== 'undefined') {
    const logData = {
      event: eventName,
      timestamp: new Date().toISOString(),
      location: window.location.pathname,
      ...payload,
    };
    
    // Log structured analytics event for debugging / future integration with GA4 / PostHog
    console.log('[EstateMotion Analytics]', logData);

    // Push to window.dataLayer if Google Tag Manager is present
    if ((window as any).dataLayer) {
      (window as any).dataLayer.push(logData);
    }
  }
};
