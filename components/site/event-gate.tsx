'use client';
import type { ReactNode } from 'react';
import { useRestaurantTime } from '@/components/cart/cart-provider';
import { eventIsVisible } from '@/lib/event';
import { featuredEvent } from '@/content/event';

/** Shows its children while the featured event is current and the fallback once it has passed. */
export function EventGate({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const date = useRestaurantTime()?.date ?? null;
  return eventIsVisible(featuredEvent, date) ? children : fallback;
}
