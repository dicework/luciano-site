import { getTranslator, type Locale } from '@/i18n';
import type { FeaturedEvent } from '@/types/event';
import Image from 'next/image';
import Link from '@/components/i18n/localized-link';
import { restaurant } from '@/content/restaurant';
import { ArrowUpRight, Phone, ZoomIn } from 'lucide-react';

export function FeaturedEventSection({ event, locale = 'bg' }: { event: FeaturedEvent; locale?: Locale }) {
  const t = getTranslator(locale);
  const titleId = event.id + '-title';
  return (
    <section className="event-section" id={event.id} aria-labelledby={titleId}>
      <div className="event-inner wrap">
        <a className="event-poster" href={event.poster.src} target="_blank" rel="noopener">
          <Image
            src={event.poster.src}
            alt={t(event.poster.alt)}
            width={event.poster.width}
            height={event.poster.height}
            loading="lazy"
          />
          <span className="event-poster-zoom">
            <ZoomIn size={14} aria-hidden="true" />
            {t('Виж афиша')}
          </span>
        </a>
        <div className="event-copy">
          <p className="eyebrow">
            <span />
            {t(event.eyebrow)}
          </p>
          <h2 id={titleId}>
            {t(event.title)}
            <br />
            <em>{t(event.accent)}</em>
          </h2>
          <p className="event-description">{t(event.description)}</p>
          <dl className="event-facts">
            {event.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{t(fact.label)}</dt>
                <dd>
                  {t(fact.value)}
                  {fact.unit && <small> {t(fact.unit)}</small>}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="event-highlights">
            {event.highlights.map((highlight) => (
              <li key={highlight}>{t(highlight)}</li>
            ))}
          </ul>
          <div className="actions">
            <Link className="btn btn-red" href="/reservations/">
              {t('Запази маса')}
              <ArrowUpRight size={18} />
            </Link>
            <a className="btn btn-outline" href={'tel:' + restaurant.phone}>
              <Phone size={16} />
              088 609 4164
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
