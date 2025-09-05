'use client';

import { useState } from 'react';
import { useEvents } from '@/lib/useEvents';
import SearchFilter from '@/components/SearchFilter';
import EventCard from '@/components/EventCard';
import { Category } from '@/lib/types';
import Link from 'next/link';

export default function HomePage() {
  const { events, rsvp } = useEvents();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');

  const filtered = events.filter(e => {
    const okTitle = query ? e.title.toLowerCase().includes(query.toLowerCase()) : true;
    const okCat = category === 'All' ? true : e.category === category;
    return okTitle && okCat;
  });

  return (
    <div>
      <h1 className="h1">Upcoming Events</h1>
      <p className="muted">Search, and filter events</p>
      <div className="spacer"></div>
      <SearchFilter query={query} setQuery={setQuery} category={category} setCategory={setCategory} />
      <div className="spacer"></div>
      <div className="grid">
        {filtered.map(e => <EventCard key={e.id} item={e} onRSVP={rsvp} />)}
      </div>
      {filtered.length === 0 && (
        <div className="card">
          <p>No events match search. <Link href="/create">Create one?</Link></p>
        </div>
      )}
    </div>
  );
}
