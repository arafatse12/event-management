'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { EventItem, Category } from './types';

type EventsState = {
  events: EventItem[];
  addEvent: (e: Omit<EventItem,'id'|'createdByUser'|'rsvps'>) => string;
  deleteEvent: (id: string) => void;
  rsvp: (id: string) => void;
  editEvent: (e: EventItem) => void;
};

const Ctx = createContext<EventsState | null>(null);

const STORAGE_CREATED = 'eventify.created';
const STORAGE_RSVP = 'eventify.rsvp';

export function EventsProvider({ children }: { children: React.ReactNode }) {
  const [baseEvents, setBaseEvents] = useState<EventItem[]>([]);
  const [created, setCreated] = useState<EventItem[]>([]);
  const [rsvps, setRsvps] = useState<Record<string,number>>({});

  // Load initial events from API
  useEffect(() => {
    fetch('/api/events').then(r => r.json()).then((data: EventItem[]) => {
      setBaseEvents(data);
    });
  }, []);

  // Load created events & RSVPs from localStorage
  useEffect(() => {
    try {
      const c = localStorage.getItem(STORAGE_CREATED);
      if (c) setCreated(JSON.parse(c));
    } catch {}
    try {
      const r = localStorage.getItem(STORAGE_RSVP);
      if (r) setRsvps(JSON.parse(r));
    } catch {}
  }, []);

  // Persist created/RSVP
  useEffect(() => {
    try { localStorage.setItem(STORAGE_CREATED, JSON.stringify(created)); } catch {}
  }, [created]);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_RSVP, JSON.stringify(rsvps)); } catch {}
  }, [rsvps]);

  const merged = useMemo(() => {
    const withRsvp = (e: EventItem): EventItem => ({ ...e, rsvps: rsvps[e.id] ?? e.rsvps ?? 0 });
    const combined = [...baseEvents.map(withRsvp), ...created.map(withRsvp)];
    combined.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return combined;
  }, [baseEvents, created, rsvps]);

  const api: EventsState = {
    events: merged,
    addEvent: (e) => {
      const id = `u_${Date.now().toString(36)}`;
      const newEvent: EventItem = { ...e, id, createdByUser: true, rsvps: 0 };
      setCreated(prev => [...prev, newEvent]);
      return id;
    },
    deleteEvent: (id) => {
      setCreated(prev => prev.filter(e => e.id !== id));
    },
    rsvp: (id) => {
      setRsvps(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    },
    editEvent: (e) => {
      setCreated(prev => prev.map(x => x.id === e.id ? { ...e, createdByUser: true } : x));
    }
  };

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useEvents() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useEvents must be used within EventsProvider');
  return ctx;
}

export function useEventById(id: string) {
  const { events } = useEvents();
  return events.find(e => e.id === id);
}

export function filterEvents(items: EventItem[], q: string, category: Category | 'All') {
  let list = items;
  if (q.trim()) {
    const term = q.trim().toLowerCase();
    list = list.filter(e => e.title.toLowerCase().includes(term));
  }
  if (category !== 'All') {
    list = list.filter(e => e.category === category);
  }
  return list;
}
