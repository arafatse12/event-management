'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEvents, useEventById } from '@/lib/useEvents';

export default function EventDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { rsvp } = useEvents();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const event = useEventById(id);

  if (!event) {
    return (
      <div className="card">
        <p>Loading event...</p>
        <p className="muted">If this persists, the event may not exist.</p>
      </div>
    );
  }

  const d = new Date(event.date);
  const dstr = d.toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'short' });

  return (
    <div>
      <h1 className="h1">{event.title}</h1>
      <div className="row" style={{gap:8}}>
        <div className="badge">{event.category}</div>
        {event.createdByUser && <div className="badge">Created by you</div>}
      </div>
      <div className="spacer"></div>
      <div className="card">
        <p className="muted">{dstr} • {event.location}</p>
        <div className="spacer"></div>
        <p>{event.description}</p>
        <div className="spacer"></div>
        <div className="row">
          <button onClick={()=>rsvp(event.id)}>RSVP ({event.rsvps ?? 0})</button>
          <button onClick={()=>router.back()}>Back</button>
        </div>
      </div>
    </div>
  );
}
