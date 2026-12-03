export interface FeaturedEvent {
  /** Anchor of the home page section, also linked from the top bar and the hero stamp. */
  id: string;
  /** Last day the event is shown, in Sofia time (YYYY-MM-DD, inclusive). */
  showUntil: string;
  poster: { src: string; width: number; height: number; alt: string };
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  facts: { label: string; value: string; unit?: string }[];
  highlights: string[];
  announcement: string;
  stamp: { top: string; main: string; bottom: string };
}
