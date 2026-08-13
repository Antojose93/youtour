import { business } from '../data/tours';

export function track(event, params = {}) {
  if (localStorage.getItem('analytics-consent') !== 'accepted' || !business.gaMeasurementId || !window.gtag) return;
  window.gtag('event', event, params);
}
