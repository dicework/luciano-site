import type { FeaturedEvent } from '../types/event.ts';

// The home page event: a section after the hero, a link in the top bar and the hero stamp.
// It hides itself after `showUntil`; set this to null to remove it, or replace it for the next event.
// Every Bulgarian string needs an English entry in i18n/en.ts.
export const featuredEvent: FeaturedEvent | null = {
  id: 'nova-godina',
  showUntil: '2026-12-31',
  poster: {
    src: '/images/events/nova-godina-2027.webp',
    width: 1024,
    height: 1536,
    alt: 'Афиш на новогодишната вечер в Пицария Лучиано: 31 декември, старт 20:00, куверт 65 € на човек, жива музика и празнично меню',
  },
  eyebrow: '31 ДЕКЕМВРИ · НОВОГОДИШНА ВЕЧЕР',
  title: 'Посрещнете 2027',
  accent: 'при нас.',
  description:
    'Празнична вечер с вкус, жива музика и настроение. Музикална програма, новогодишна томбола с награди, танци и баница с късмети.',
  facts: [
    { label: 'Старт', value: '20:00 ч.' },
    { label: 'Куверт', value: '65 €', unit: '/ човек' },
    { label: 'Музика', value: 'На живо' },
  ],
  highlights: [
    'Welcome drink: чаша шампанско',
    'Празнично меню с основно по избор',
    'Ракия, безалкохолно и минерална вода',
    'Чаша шампанско след полунощ',
  ],
  announcement: 'НОВА ГОДИНА 2027 · ЗАПАЗЕТЕ МАСА',
  stamp: { top: 'НОВОГОДИШНА ВЕЧЕР', main: '2027', bottom: 'ЗАПАЗИ МАСА →' },
};
