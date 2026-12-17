'use client';

import { useState, useSyncExternalStore, type ReactNode } from 'react';
import type { ProjectCategory } from '@/lib/projects.config';

const categories = ['all', 'product', 'platform', 'automation'] as const;
const subscribe = () => () => {};

export function ProjectFilter({ items, labels, group, singular, plural }: {
  items: { id: string; category: ProjectCategory; content: ReactNode }[];
  group: string;
  singular: string;
  plural: string;
  labels: Record<(typeof categories)[number], string>;
}) {
  const [category, setCategory] = useState<(typeof categories)[number]>('all');
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const visible = category === 'all' ? items : items.filter(item => item.category === category);
  const count = (visible.length === 1 ? singular : plural).replace('{{count}}', String(visible.length));
  return <div className="author-catalog">
    {ready && <div className="author-filters" role="group" aria-label={group}>
      {categories.map(value => {
        const total = value === 'all' ? items.length : items.filter(item => item.category === value).length;
        return <button key={value} type="button" aria-pressed={category === value}
          disabled={!total} onClick={event => {
            if (value === category) return;
            const catalog = event.currentTarget.closest('.author-catalog');
            if (catalog && catalog.getBoundingClientRect().top < 110) {
              catalog.scrollIntoView({ block: 'start', behavior: 'instant' });
            }
            setCategory(value);
          }}>
          {labels[value]}<sup aria-hidden="true">{total}</sup>
        </button>;
      })}
      <span className="sr-only" aria-live="polite" aria-atomic="true">{count}</span>
    </div>}
    <div className="author-projects">{visible.map(item => item.content)}</div>
  </div>;
}
