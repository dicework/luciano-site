import type { FeaturedEvent } from '../types/event';

/**
 * Whether the event is still shown on `date` (Sofia time, YYYY-MM-DD).
 * An unknown date counts as shown, so the server render and first paint match the content file;
 * the browser hides the event once it knows the date is past `showUntil`.
 */
export function eventIsVisible(event: FeaturedEvent | null, date: string | null): event is FeaturedEvent {
  return Boolean(event && (date === null || date <= event.showUntil));
}
