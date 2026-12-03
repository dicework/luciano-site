import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { eventIsVisible } from '../lib/event.ts';
import { featuredEvent } from '../content/event.ts';
import type { FeaturedEvent } from '../types/event.ts';

const event = { ...featuredEvent, showUntil: '2026-12-31' } as FeaturedEvent;

void test('the home page event shows through its last day and hides the day after', () => {
  assert.equal(eventIsVisible(null, '2026-12-01'), false);
  assert.equal(eventIsVisible(event, '2026-12-03'), true);
  assert.equal(eventIsVisible(event, '2026-12-31'), true);
  assert.equal(eventIsVisible(event, '2027-01-01'), false);
  // Before the browser knows the Sofia date, the server render and first paint keep the event.
  assert.equal(eventIsVisible(event, null), true);
});

void test('the configured event has a valid last day, its poster and unique anchors', () => {
  if (!featuredEvent) return;
  assert.match(featuredEvent.showUntil, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(featuredEvent.poster.src.startsWith('/images/'));
  assert.ok(existsSync('public' + featuredEvent.poster.src), featuredEvent.poster.src);
  assert.match(featuredEvent.id, /^[a-z0-9-]+$/);
  assert.equal(new Set(featuredEvent.facts.map((fact) => fact.label)).size, featuredEvent.facts.length);
});
