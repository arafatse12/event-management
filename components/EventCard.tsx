'use client';

import Link from 'next/link';
import { EventItem } from '@/lib/types';

export default function EventCard({ item, onRSVP }: { item: EventItem, onRSVP?: (id: string)=>void }) {
  const d = new Date(item.date);
  const dstr = d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <div className="badge">{item.category}</div>
        {item.createdByUser && <div className="badge">Created by you</div>}
      </div>
      <h3 className="h2" style={{marginTop:8}}><Link href={`/events/${item.id}`}>{item.title}</Link></h3>
      <div className="muted">{dstr} • {item.location}</div>
      <div className="spacer"></div>
      <div className="row" style={{justifyContent:'space-between'}}>
        <Link href={`/events/${item.id}`}><button>View Details</button></Link>
        {onRSVP && <button onClick={()=>onRSVP(item.id)}>RSVP ({item.rsvps ?? 0})</button>}
      </div>
    </div>
  );
}
