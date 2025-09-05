'use client';

import Link from 'next/link';
import { useEvents } from '@/lib/useEvents';

export default function MyEventsPage() {
  const { events, deleteEvent } = useEvents();
  const my = events.filter(e => e.createdByUser);

  return (
    <div>
      <h1 className="h1">My Events</h1>
      <p className="muted">Only events you created here. You can delete them.</p>
      <div className="spacer"></div>
      {my.length === 0 && (
        <div className="card">
          <p>You haven’t created any events yet. <Link href="/create">Create one now</Link>.</p>
        </div>
      )}
      <ul className="grid">
        {my.map(e => (
          <li key={e.id} className="card">
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <h3 className="h2">{e.title}</h3>
                <div className="muted">{new Date(e.date).toLocaleString()}</div>
              </div>
              <div className="row">
                <Link href={`/events/${e.id}`}><button>Open</button></Link>
                <button onClick={()=>deleteEvent(e.id)}>Delete</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
