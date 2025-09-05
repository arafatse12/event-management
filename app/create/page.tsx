'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useEvents } from '@/lib/useEvents';
import { Category } from '@/lib/types';

export default function CreatePage() {
  const { addEvent } = useEvents();
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<Category>('Conference');
  const [error, setError] = useState<string>('');

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!title.trim() || !description.trim() || !date || !time || !location.trim()) {
      setError('Please fill all fields.');
      return;
    }
    const iso = new Date(`${date}T${time}`).toISOString();
    const id = addEvent({ title, description, date: iso, location, category });
    router.push('/my-events');
  }

  return (
    <div>
      <h1 className="h1">Create Event</h1>
      <form className="card" onSubmit={onSubmit}>
        {error && <p role="alert" style={{color:'#f87171'}}>{error}</p>}
        <div className="row">
          <div style={{flex:1, minWidth:240}}>
            <div className="label">Title</div>
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Event title" />
          </div>
          <div>
            <div className="label">Category</div>
            <select value={category} onChange={e=>setCategory(e.target.value as Category)}>
              <option value="Conference">Conference</option>
              <option value="Workshop">Workshop</option>
              <option value="Meetup">Meetup</option>
            </select>
          </div>
        </div>

        <div className="spacer"></div>

        <div className="row">
          <div>
            <div className="label">Date</div>
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
          </div>
          <div>
            <div className="label">Time</div>
            <input type="time" value={time} onChange={e=>setTime(e.target.value)} />
          </div>
          <div style={{flex:1, minWidth:240}}>
            <div className="label">Location</div>
            <input value={location} onChange={e=>setLocation(e.target.value)} placeholder="City / Venue" />
          </div>
        </div>

        <div className="spacer"></div>

        <div>
          <div className="label">Description</div>
          <textarea rows={5} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Describe the event..." />
        </div>

        <div className="spacer"></div>
        <button type="submit">Save Event</button>
      </form>
    </div>
  );
}
